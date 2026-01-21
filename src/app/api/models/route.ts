import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { deleteFromR2 } from "@/lib/r2/client";
import { z } from "zod";

const createModelSchema = z.object({
  work_id: z.string().uuid(),
  name: z.string().min(1),
  r2_key: z.string().min(1),
  file_type: z.string().optional(),
  file_size: z.number().optional(),
  thumbnail_url: z.string().url().optional(),
  transform: z
    .object({
      position: z.tuple([z.number(), z.number(), z.number()]),
      rotation: z.tuple([z.number(), z.number(), z.number()]),
      scale: z.tuple([z.number(), z.number(), z.number()]),
    })
    .optional(),
});

const updateModelSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).optional(),
  thumbnail_url: z.string().url().optional().nullable(),
  transform: z
    .object({
      position: z.tuple([z.number(), z.number(), z.number()]),
      rotation: z.tuple([z.number(), z.number(), z.number()]),
      scale: z.tuple([z.number(), z.number(), z.number()]),
    })
    .optional(),
});

// GET - List models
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
    const workId = searchParams.get("workId");

    let query = supabase.from("models").select(`
      *,
      works!inner (user_id)
    `);

    if (workId) {
      query = query.eq("work_id", workId);
    }

    // Only get models belonging to user's works
    query = query.eq("works.user_id", user.id);

    const { data, error } = await query.order("created_at", {
      ascending: false,
    });

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Error fetching models:", error);
    return NextResponse.json(
      { error: "Failed to fetch models" },
      { status: 500 }
    );
  }
}

// POST - Create model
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
    const validated = createModelSchema.parse(body);

    // Verify work belongs to user
    const { data: work } = await supabase
      .from("works")
      .select("id")
      .eq("id", validated.work_id)
      .eq("user_id", user.id)
      .single();

    if (!work) {
      return NextResponse.json(
        { error: "Work not found or unauthorized" },
        { status: 404 }
      );
    }

    const { data, error } = await supabase
      .from("models")
      .insert(validated)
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
    console.error("Error creating model:", error);
    return NextResponse.json(
      { error: "Failed to create model" },
      { status: 500 }
    );
  }
}

// PATCH - Update model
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
    const validated = updateModelSchema.parse(body);
    const { id, ...updateData } = validated;

    // Verify model belongs to user's work
    const { data: model } = await supabase
      .from("models")
      .select(`
        id,
        works!inner (user_id)
      `)
      .eq("id", id)
      .single();

    if (!model || (model.works as { user_id: string }).user_id !== user.id) {
      return NextResponse.json(
        { error: "Model not found or unauthorized" },
        { status: 404 }
      );
    }

    const { data, error } = await supabase
      .from("models")
      .update(updateData)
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
    console.error("Error updating model:", error);
    return NextResponse.json(
      { error: "Failed to update model" },
      { status: 500 }
    );
  }
}

// DELETE - Delete model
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
      return NextResponse.json(
        { error: "Model ID required" },
        { status: 400 }
      );
    }

    // Get model and verify ownership
    const { data: model } = await supabase
      .from("models")
      .select(`
        id,
        r2_key,
        works!inner (user_id)
      `)
      .eq("id", id)
      .single();

    if (!model || (model.works as { user_id: string }).user_id !== user.id) {
      return NextResponse.json(
        { error: "Model not found or unauthorized" },
        { status: 404 }
      );
    }

    // Delete from R2
    try {
      await deleteFromR2(model.r2_key);
    } catch (r2Error) {
      console.error("Error deleting from R2:", r2Error);
      // Continue with database deletion even if R2 fails
    }

    // Delete from database
    const { error } = await supabase.from("models").delete().eq("id", id);

    if (error) throw error;

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("Error deleting model:", error);
    return NextResponse.json(
      { error: "Failed to delete model" },
      { status: 500 }
    );
  }
}
