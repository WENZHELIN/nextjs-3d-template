import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const createWorkSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional(),
  thumbnail_url: z.string().url().optional(),
  is_published: z.boolean().default(false),
  is_featured: z.boolean().default(false),
  metadata: z.record(z.unknown()).optional(),
});

const updateWorkSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  description: z.string().optional().nullable(),
  thumbnail_url: z.string().url().optional().nullable(),
  is_published: z.boolean().optional(),
  is_featured: z.boolean().optional(),
  metadata: z.record(z.unknown()).optional(),
});

// GET - List works
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const includeModels = searchParams.get("includeModels") === "true";

    let query = supabase.from("works").select(
      includeModels
        ? `
        *,
        models (*)
      `
        : "*"
    );

    query = query.eq("user_id", user.id);

    const { data, error } = await query.order("created_at", {
      ascending: false,
    });

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Error fetching works:", error);
    return NextResponse.json(
      { error: "Failed to fetch works" },
      { status: 500 }
    );
  }
}

// POST - Create work
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validated = createWorkSchema.parse(body);

    // Check if slug is unique
    const { data: existing } = await supabase
      .from("works")
      .select("id")
      .eq("slug", validated.slug)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "Slug already exists" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("works")
      .insert({
        ...validated,
        user_id: user.id,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error creating work:", error);
    return NextResponse.json(
      { error: "Failed to create work" },
      { status: 500 }
    );
  }
}

// PATCH - Update work
export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validated = updateWorkSchema.parse(body);
    const { id, ...updateData } = validated;

    // Verify work belongs to user
    const { data: work } = await supabase
      .from("works")
      .select("id")
      .eq("id", id)
      .eq("user_id", user.id)
      .single();

    if (!work) {
      return NextResponse.json(
        { error: "Work not found or unauthorized" },
        { status: 404 }
      );
    }

    // If updating slug, check uniqueness
    if (updateData.slug) {
      const { data: existing } = await supabase
        .from("works")
        .select("id")
        .eq("slug", updateData.slug)
        .neq("id", id)
        .single();

      if (existing) {
        return NextResponse.json(
          { error: "Slug already exists" },
          { status: 400 }
        );
      }
    }

    const { data, error } = await supabase
      .from("works")
      .update({
        ...updateData,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error updating work:", error);
    return NextResponse.json(
      { error: "Failed to update work" },
      { status: 500 }
    );
  }
}

// DELETE - Delete work
export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Work ID required" }, { status: 400 });
    }

    // Verify work belongs to user
    const { data: work } = await supabase
      .from("works")
      .select("id")
      .eq("id", id)
      .eq("user_id", user.id)
      .single();

    if (!work) {
      return NextResponse.json(
        { error: "Work not found or unauthorized" },
        { status: 404 }
      );
    }

    // Delete work (models will be cascade deleted by database)
    const { error } = await supabase.from("works").delete().eq("id", id);

    if (error) throw error;

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("Error deleting work:", error);
    return NextResponse.json(
      { error: "Failed to delete work" },
      { status: 500 }
    );
  }
}
