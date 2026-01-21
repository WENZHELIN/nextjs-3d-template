-- Vector extension for AI features
-- Requires: feature/ai branch
-- Run this migration with: supabase db push

-- Enable pgvector extension
create extension if not exists vector;

-- Embeddings table for RAG
create table if not exists embeddings (
  id uuid primary key default gen_random_uuid(),
  content text not null,
  metadata jsonb default '{}',
  embedding vector(1536),  -- OpenAI embedding dimension
  created_at timestamptz default now()
);

-- Create index for similarity search
create index if not exists idx_embeddings_embedding on embeddings
using ivfflat (embedding vector_cosine_ops)
with (lists = 100);

-- Function to search similar embeddings
create or replace function match_embeddings(
  query_embedding vector(1536),
  match_threshold float,
  match_count int
)
returns table (
  id uuid,
  content text,
  metadata jsonb,
  similarity float
)
language plpgsql
as $$
begin
  return query
  select
    embeddings.id,
    embeddings.content,
    embeddings.metadata,
    1 - (embeddings.embedding <=> query_embedding) as similarity
  from embeddings
  where 1 - (embeddings.embedding <=> query_embedding) > match_threshold
  order by similarity desc
  limit match_count;
end;
$$;

-- RLS policies for embeddings
alter table embeddings enable row level security;

-- Allow read access for authenticated users
create policy "Authenticated users can read embeddings"
  on embeddings for select
  using (auth.role() = 'authenticated');

-- Allow insert for authenticated users
create policy "Authenticated users can insert embeddings"
  on embeddings for insert
  with check (auth.role() = 'authenticated');
