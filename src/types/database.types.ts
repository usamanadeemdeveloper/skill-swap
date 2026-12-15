export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: number
          name: string
          slug: string
        }
        Insert: {
          id?: never
          name: string
          slug: string
        }
        Update: {
          id?: never
          name?: string
          slug?: string
        }
        Relationships: []
      }
      exchange_lessons: {
        Row: {
          accepted_at: string | null
          completed_at: string | null
          exchange_id: string
          id: string
          last_read_at: string | null
          learner_id: string
          learning_plan: Json | null
          skill_id: number
          teacher_id: string
        }
        Insert: {
          accepted_at?: string | null
          completed_at?: string | null
          exchange_id: string
          id?: string
          last_read_at?: string | null
          learner_id: string
          learning_plan?: Json | null
          skill_id: number
          teacher_id: string
        }
        Update: {
          accepted_at?: string | null
          completed_at?: string | null
          exchange_id?: string
          id?: string
          last_read_at?: string | null
          learner_id?: string
          learning_plan?: Json | null
          skill_id?: number
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exchange_lessons_exchange_id_fkey"
            columns: ["exchange_id"]
            isOneToOne: false
            referencedRelation: "exchanges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exchange_lessons_learner_id_fkey"
            columns: ["learner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exchange_lessons_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exchange_lessons_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      exchanges: {
        Row: {
          created_at: string
          created_by: string
          id: string
          message: string | null
          status: Database["public"]["Enums"]["exchange_status"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          message?: string | null
          status?: Database["public"]["Enums"]["exchange_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          message?: string | null
          status?: Database["public"]["Enums"]["exchange_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "exchanges_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          body: string
          created_at: string
          exchange_id: string
          id: number
          sender_id: string
        }
        Insert: {
          body: string
          created_at?: string
          exchange_id: string
          id?: never
          sender_id: string
        }
        Update: {
          body?: string
          created_at?: string
          exchange_id?: string
          id?: never
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_exchange_id_fkey"
            columns: ["exchange_id"]
            isOneToOne: false
            referencedRelation: "exchanges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_skills: {
        Row: {
          kind: Database["public"]["Enums"]["skill_kind"]
          level: Database["public"]["Enums"]["skill_level"]
          profile_id: string
          skill_id: number
        }
        Insert: {
          kind: Database["public"]["Enums"]["skill_kind"]
          level?: Database["public"]["Enums"]["skill_level"]
          profile_id: string
          skill_id: number
        }
        Update: {
          kind?: Database["public"]["Enums"]["skill_kind"]
          level?: Database["public"]["Enums"]["skill_level"]
          profile_id?: string
          skill_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "profile_skills_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          department: string | null
          email_notifications: boolean
          full_name: string
          id: string
          role: Database["public"]["Enums"]["user_role"]
          semester: number | null
          suspended_at: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          department?: string | null
          email_notifications?: boolean
          full_name: string
          id: string
          role?: Database["public"]["Enums"]["user_role"]
          semester?: number | null
          suspended_at?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          department?: string | null
          email_notifications?: boolean
          full_name?: string
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          semester?: number | null
          suspended_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          key: string
          request_count: number
          window_ends_at: string
        }
        Insert: {
          key: string
          request_count: number
          window_ends_at: string
        }
        Update: {
          key?: string
          request_count?: number
          window_ends_at?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          lesson_id: string
          rating: number
        }
        Insert: {
          comment?: string | null
          created_at?: string
          lesson_id: string
          rating: number
        }
        Update: {
          comment?: string | null
          created_at?: string
          lesson_id?: string
          rating?: number
        }
        Relationships: [
          {
            foreignKeyName: "reviews_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: true
            referencedRelation: "exchange_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      skills: {
        Row: {
          category_id: number
          id: number
          name: string
          slug: string
        }
        Insert: {
          category_id: number
          id?: never
          name: string
          slug: string
        }
        Update: {
          category_id?: number
          id?: never
          name?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "skills_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      cancel_exchange: {
        Args: { p_exchange_id: string }
        Returns: Database["public"]["Enums"]["exchange_status"]
      }
      check_rate_limit: {
        Args: { p_key: string; p_limit: number; p_window_seconds: number }
        Returns: {
          allowed: boolean
          retry_after_seconds: number
        }[]
      }
      confirm_exchange_completion: {
        Args: { p_exchange_id: string }
        Returns: Database["public"]["Enums"]["exchange_status"]
      }
      count_unread_messages: {
        Args: never
        Returns: {
          exchange_id: string
          unread: number
        }[]
      }
      create_exchange: {
        Args: { p_lessons: Json; p_message?: string }
        Returns: string
      }
      find_matches: {
        Args: { p_limit?: number }
        Returns: {
          avatar_url: string
          bio: string
          department: string
          full_name: string
          id: string
          semester: number
          they_teach: Json
          you_teach: Json
        }[]
      }
      find_three_way_matches: {
        Args: { p_limit?: number }
        Returns: {
          second_avatar: string
          second_id: string
          second_name: string
          second_teaches: Json
          third_avatar: string
          third_id: string
          third_name: string
          third_teaches: Json
          you_teach: Json
        }[]
      }
      get_admin_stats: { Args: never; Returns: Json }
      get_profile_reviews: {
        Args: { p_profile_id: string }
        Returns: {
          comment: string
          created_at: string
          lesson_id: string
          rating: number
        }[]
      }
      list_skill_overview: {
        Args: never
        Returns: {
          category_name: string
          category_slug: string
          id: number
          name: string
          slug: string
          student_count: number
        }[]
      }
      mark_exchange_read: {
        Args: { p_exchange_id: string }
        Returns: undefined
      }
      respond_to_exchange: {
        Args: { p_accept: boolean; p_exchange_id: string }
        Returns: Database["public"]["Enums"]["exchange_status"]
      }
      save_learning_plan: {
        Args: { p_lesson_id: string; p_plan: Json }
        Returns: undefined
      }
      search_students: {
        Args: {
          p_category?: string
          p_limit?: number
          p_offset?: number
          p_search?: string
          p_skill?: string
        }
        Returns: {
          avatar_url: string
          bio: string
          department: string
          full_name: string
          id: string
          offered: Json
          semester: number
          total_count: number
          wanted: Json
        }[]
      }
      set_profile_skills: { Args: { p_skills: Json }; Returns: undefined }
      set_user_role: {
        Args: {
          p_role: Database["public"]["Enums"]["user_role"]
          p_user_id: string
        }
        Returns: undefined
      }
      set_user_suspension: {
        Args: { p_suspended: boolean; p_user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      exchange_status:
        | "pending"
        | "accepted"
        | "rejected"
        | "cancelled"
        | "completed"
      skill_kind: "offered" | "wanted"
      skill_level: "beginner" | "intermediate" | "advanced"
      user_role: "student" | "admin" | "super_admin"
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
    Enums: {
      exchange_status: [
        "pending",
        "accepted",
        "rejected",
        "cancelled",
        "completed",
      ],
      skill_kind: ["offered", "wanted"],
      skill_level: ["beginner", "intermediate", "advanced"],
      user_role: ["student", "admin", "super_admin"],
    },
  },
} as const

