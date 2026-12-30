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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      accounts: {
        Row: {
          billing_cutoff_day: number | null
          color: string | null
          created_at: string
          credit_limit: number | null
          currency: string
          id: string
          initial_balance: number
          is_archived: boolean
          name: string
          sum_to_total: boolean | null
          type: Database["public"]["Enums"]["account_type"]
          updated_at: string
          user_id: string
        }
        Insert: {
          billing_cutoff_day?: number | null
          color?: string | null
          created_at?: string
          credit_limit?: number | null
          currency?: string
          id?: string
          initial_balance?: number
          is_archived?: boolean
          name: string
          sum_to_total?: boolean | null
          type: Database["public"]["Enums"]["account_type"]
          updated_at?: string
          user_id: string
        }
        Update: {
          billing_cutoff_day?: number | null
          color?: string | null
          created_at?: string
          credit_limit?: number | null
          currency?: string
          id?: string
          initial_balance?: number
          is_archived?: boolean
          name?: string
          sum_to_total?: boolean | null
          type?: Database["public"]["Enums"]["account_type"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          budget: number | null
          created_at: string
          icon: string | null
          id: string
          is_archived: boolean | null
          name: string
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
          user_id: string
        }
        Insert: {
          budget?: number | null
          created_at?: string
          icon?: string | null
          id?: string
          is_archived?: boolean | null
          name: string
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          user_id: string
        }
        Update: {
          budget?: number | null
          created_at?: string
          icon?: string | null
          id?: string
          is_archived?: boolean | null
          name?: string
          type?: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          accent_color: string | null
          avatar_url: string | null
          full_name: string | null
          id: string
          show_amounts: boolean | null
          updated_at: string | null
          username: string | null
          website: string | null
        }
        Insert: {
          accent_color?: string | null
          avatar_url?: string | null
          full_name?: string | null
          id: string
          show_amounts?: boolean | null
          updated_at?: string | null
          username?: string | null
          website?: string | null
        }
        Update: {
          accent_color?: string | null
          avatar_url?: string | null
          full_name?: string | null
          id?: string
          show_amounts?: boolean | null
          updated_at?: string | null
          username?: string | null
          website?: string | null
        }
        Relationships: []
      }
      transactions: {
        Row: {
          account_id: string
          amount: number
          category_id: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          id: string
          is_archived: boolean | null
          raw_text: string | null
          source: Database["public"]["Enums"]["transaction_source"]
          transaction_date: string
          transfer_id: string | null
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
          user_id: string
        }
        Insert: {
          account_id: string
          amount: number
          category_id?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          id?: string
          is_archived?: boolean | null
          raw_text?: string | null
          source?: Database["public"]["Enums"]["transaction_source"]
          transaction_date?: string
          transfer_id?: string | null
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          user_id: string
        }
        Update: {
          account_id?: string
          amount?: number
          category_id?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          id?: string
          is_archived?: boolean | null
          raw_text?: string | null
          source?: Database["public"]["Enums"]["transaction_source"]
          transaction_date?: string
          transfer_id?: string | null
          type?: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_category_id_fkey"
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
      archive_account: { Args: { p_account_id: string }; Returns: undefined }
      archive_category: { Args: { p_category_id: string }; Returns: undefined }
      archive_transaction: {
        Args: { p_transaction_id: string }
        Returns: undefined
      }
      create_account: {
        Args: {
          p_billing_cutoff_day?: number
          p_color?: string
          p_credit_limit?: number
          p_currency?: string
          p_initial_balance?: number
          p_name: string
          p_sum_to_total?: boolean
          p_type: Database["public"]["Enums"]["account_type"]
        }
        Returns: {
          billing_cutoff_day: number | null
          color: string | null
          created_at: string
          credit_limit: number | null
          currency: string
          id: string
          initial_balance: number
          is_archived: boolean
          name: string
          sum_to_total: boolean | null
          type: Database["public"]["Enums"]["account_type"]
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "accounts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_category:
        | {
            Args: {
              p_budget?: number
              p_name: string
              p_type: Database["public"]["Enums"]["transaction_type"]
            }
            Returns: {
              budget: number | null
              created_at: string
              icon: string | null
              id: string
              is_archived: boolean | null
              name: string
              type: Database["public"]["Enums"]["transaction_type"]
              updated_at: string
              user_id: string
            }
            SetofOptions: {
              from: "*"
              to: "categories"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: {
              p_budget?: number
              p_icon?: string
              p_name: string
              p_type: Database["public"]["Enums"]["transaction_type"]
            }
            Returns: {
              budget: number | null
              created_at: string
              icon: string | null
              id: string
              is_archived: boolean | null
              name: string
              type: Database["public"]["Enums"]["transaction_type"]
              updated_at: string
              user_id: string
            }
            SetofOptions: {
              from: "*"
              to: "categories"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      create_transaction: {
        Args: {
          p_account_id: string
          p_amount: number
          p_category_id: string
          p_description?: string
          p_transaction_date: string
          p_type: Database["public"]["Enums"]["transaction_type"]
        }
        Returns: {
          account_id: string
          amount: number
          budget_amount: number
          category_id: string
          created_at: string
          deleted_at: string
          description: string
          id: string
          is_archived: boolean
          remaining_amount: number
          remaining_percentage: number
          spent_amount: number
          transaction_date: string
          transfer_id: string
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
          user_id: string
        }[]
      }
      create_transfer: {
        Args: {
          p_amount: number
          p_description?: string
          p_from_account_id: string
          p_to_account_id: string
          p_transaction_date: string
        }
        Returns: string
      }
      get_account_balances: {
        Args: never
        Returns: {
          account_color: string
          account_created_at: string
          account_currency: string
          account_id: string
          account_name: string
          account_sum_to_total: boolean
          account_type: string
          balance: number
          billing_cutoff_day: number
          credit_balance: number
          credit_limit: number
          credit_pending: number
        }[]
      }
      get_all_categories_budget_summary: {
        Args: { p_month?: string }
        Returns: {
          budget_amount: number
          category_icon: string
          category_id: string
          category_name: string
          percentage_used: number
          spent_amount: number
        }[]
      }
      get_category_budget_summary: {
        Args: { p_category_id: string }
        Returns: {
          budget: number
          percentage_used: number
          remaining: number
          spent: number
        }[]
      }
      get_category_summary: {
        Args: {
          p_month?: string
          p_period?: string
          p_type?: Database["public"]["Enums"]["transaction_type"]
        }
        Returns: {
          category_icon: string
          category_id: string
          category_name: string
          total_amount: number
        }[]
      }
      get_daily_summary_by_month: {
        Args: { p_month?: string }
        Returns: {
          day_date: string
          total_expense: number
          total_income: number
          total_transfer: number
        }[]
      }
      get_monthly_financial_summary: {
        Args: { p_month?: string }
        Returns: {
          monthly_balance: number
          total_balance: number
          total_credit_debt: number
          total_expense_month: number
          total_income_month: number
        }[]
      }
      get_monthly_income_expenses: {
        Args: never
        Returns: {
          month: string
          total_expense: number
          total_income: number
        }[]
      }
      get_recent_transactions: {
        Args: { limit_count?: number }
        Returns: {
          account_id: string
          amount: number
          category_id: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          id: string
          is_archived: boolean | null
          raw_text: string | null
          source: Database["public"]["Enums"]["transaction_source"]
          transaction_date: string
          transfer_id: string | null
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "transactions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_spending_projection: {
        Args: never
        Returns: {
          avg_daily_expense: number
          days_in_period: number
          days_with_transactions: number
          diff_vs_last_month: number
          has_previous_month: boolean
          projected_end_balance: number
        }[]
      }
      get_transactions_by_category: {
        Args: { p_category_id: string; p_month?: string }
        Returns: {
          account_id: string
          account_name: string
          amount: number
          category_icon: string
          category_id: string
          category_name: string
          description: string
          id: string
          is_transfer: boolean
          transaction_date: string
          type: string
        }[]
      }
      get_transactions_by_day: {
        Args: { p_date: string }
        Returns: {
          account_id: string
          account_name: string
          amount: number
          category_icon: string
          category_id: string
          category_name: string
          description: string
          from_account_name: string
          id: string
          is_transfer: boolean
          source: Database["public"]["Enums"]["transaction_source"]
          to_account_name: string
          transaction_date: string
          transfer_id: string
          type: string
        }[]
      }
      get_user_accounts: {
        Args: never
        Returns: {
          color: string
          id: string
          name: string
          sum_to_total: boolean
          type: Database["public"]["Enums"]["account_type"]
        }[]
      }
      get_user_categories: {
        Args: never
        Returns: {
          budget: number
          icon: string
          id: string
          name: string
          type: Database["public"]["Enums"]["transaction_type"]
        }[]
      }
      update_account: {
        Args: {
          p_account_id: string
          p_billing_cutoff_day?: number
          p_color?: string
          p_credit_limit?: number
          p_currency: string
          p_initial_balance: number
          p_name: string
          p_sum_to_total: boolean
          p_type: Database["public"]["Enums"]["account_type"]
        }
        Returns: {
          billing_cutoff_day: number | null
          color: string | null
          created_at: string
          credit_limit: number | null
          currency: string
          id: string
          initial_balance: number
          is_archived: boolean
          name: string
          sum_to_total: boolean | null
          type: Database["public"]["Enums"]["account_type"]
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "accounts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      update_category:
        | {
            Args: {
              p_budget?: number
              p_category_id: string
              p_name: string
              p_type: Database["public"]["Enums"]["transaction_type"]
            }
            Returns: {
              budget: number | null
              created_at: string
              icon: string | null
              id: string
              is_archived: boolean | null
              name: string
              type: Database["public"]["Enums"]["transaction_type"]
              updated_at: string
              user_id: string
            }
            SetofOptions: {
              from: "*"
              to: "categories"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: {
              p_budget?: number
              p_category_id: string
              p_icon?: string
              p_name: string
              p_type: Database["public"]["Enums"]["transaction_type"]
            }
            Returns: {
              budget: number | null
              created_at: string
              icon: string | null
              id: string
              is_archived: boolean | null
              name: string
              type: Database["public"]["Enums"]["transaction_type"]
              updated_at: string
              user_id: string
            }
            SetofOptions: {
              from: "*"
              to: "categories"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      update_transaction: {
        Args: {
          p_account_id: string
          p_amount: number
          p_category_id: string
          p_description: string
          p_transaction_date: string
          p_transaction_id: string
          p_type: Database["public"]["Enums"]["transaction_type"]
        }
        Returns: {
          account_id: string
          amount: number
          category_id: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          id: string
          is_archived: boolean | null
          raw_text: string | null
          source: Database["public"]["Enums"]["transaction_source"]
          transaction_date: string
          transfer_id: string | null
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "transactions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      account_type: "bank" | "cash" | "credit" | "savings"
      transaction_source: "manual" | "auto" | "voice"
      transaction_type: "income" | "expense" | "transfer"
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
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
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
      account_type: ["bank", "cash", "credit", "savings"],
      transaction_source: ["manual", "auto", "voice"],
      transaction_type: ["income", "expense", "transfer"],
    },
  },
} as const
