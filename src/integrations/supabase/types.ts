export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      enrich_runs: {
        Row: {
          added: number
          errors: Json | null
          finished_at: string | null
          id: string
          model: string | null
          skipped: number
          source: string | null
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          added?: number
          errors?: Json | null
          finished_at?: string | null
          id?: string
          model?: string | null
          skipped?: number
          source?: string | null
          started_at?: string
          status?: string
        }
        Update: {
          added?: number
          errors?: Json | null
          finished_at?: string | null
          id?: string
          model?: string | null
          skipped?: number
          source?: string | null
          started_at?: string
          status?: string
        }
        Relationships: []
      }
      llm_quota_usage: {
        Row: {
          day: string
          model: string
          requests: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          day?: string
          model: string
          requests?: number
          updated_at?: string
        }
        Update: {
          day?: string
          model?: string
          requests?: number
          updated_at?: string
        }
        Relationships: []
      }
      name_signatures: {
        Row: {
          created_at: string
          id: string
          image_url: string | null
          name: string
          style: string
          svg_data: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url?: string | null
          name: string
          style: string
          svg_data?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string | null
          name?: string
          style?: string
          svg_data?: string | null
        }
        Relationships: []
      }
      names_enriched: {
        Row: {
          attributes: NonNullable<Json>
          confidence: number
          created_at: string
          culture: string | null
          famous_people: NonNullable<Json>
          gender: string
          history: string | null
          id: string
          languages: NonNullable<Json>
          llm_model: string | null
          meaning: string | null
          name: string
          name_day: string | null
          name_latin: string | null
          name_lower: string | null
          name_native: string | null
          origin: string | null
          popularity: number | null
          religion: string | null
          source_kind: string | null
          source_url: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attributes?: NonNullable<Json>
          confidence?: number
          created_at?: string
          culture?: string | null
          famous_people?: NonNullable<Json>
          gender: string
          history?: string | null
          id?: string
          languages?: NonNullable<Json>
          llm_model?: string | null
          meaning?: string | null
          name: string
          name_day?: string | null
          name_latin?: string | null
          name_lower?: never
          name_native?: string | null
          origin?: string | null
          popularity?: number | null
          religion?: string | null
          source_kind?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attributes?: NonNullable<Json>
          confidence?: number
          created_at?: string
          culture?: string | null
          famous_people?: NonNullable<Json>
          gender?: string
          history?: string | null
          id?: string
          languages?: NonNullable<Json>
          llm_model?: string | null
          meaning?: string | null
          name?: string
          name_day?: string | null
          name_latin?: string | null
          name_lower?: never
          name_native?: string | null
          origin?: string | null
          popularity?: number | null
          religion?: string | null
          source_kind?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      swipe_sessions: {
        Row: {
          code: string
          created_at: string
          names: NonNullable<Json>
          partner_a: NonNullable<Json>
          partner_b: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          names?: NonNullable<Json>
          partner_a?: NonNullable<Json>
          partner_b?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          names?: NonNullable<Json>
          partner_a?: NonNullable<Json>
          partner_b?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      db_size_bytes: { Args: Record<PropertyKey, never>; Returns: number }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
