export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      areas: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      asset_assignments: {
        Row: {
          asset_id: string
          assigned_at: string
          assigned_by: string | null
          close_reason: string | null
          created_at: string
          id: string
          location_id: string | null
          notes: string | null
          person_id: string
          returned_at: string | null
          status: Database["public"]["Enums"]["assignment_status"]
          updated_at: string
        }
        Insert: {
          asset_id: string
          assigned_at?: string
          assigned_by?: string | null
          close_reason?: string | null
          created_at?: string
          id?: string
          location_id?: string | null
          notes?: string | null
          person_id: string
          returned_at?: string | null
          status?: Database["public"]["Enums"]["assignment_status"]
          updated_at?: string
        }
        Update: {
          asset_id?: string
          assigned_at?: string
          assigned_by?: string | null
          close_reason?: string | null
          created_at?: string
          id?: string
          location_id?: string | null
          notes?: string | null
          person_id?: string
          returned_at?: string | null
          status?: Database["public"]["Enums"]["assignment_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_assignments_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_assignments_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_assignments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_documents: {
        Row: {
          asset_id: string
          classification: string
          created_at: string
          description: string | null
          document_on: string | null
          document_type: string
          id: string
          mime_type: string
          name: string
          size_bytes: number
          status: string
          storage_path: string
          uploaded_by: string | null
          valid_until: string | null
          version: number
        }
        Insert: {
          asset_id: string
          classification?: string
          created_at?: string
          description?: string | null
          document_on?: string | null
          document_type: string
          id?: string
          mime_type: string
          name: string
          size_bytes: number
          status?: string
          storage_path: string
          uploaded_by?: string | null
          valid_until?: string | null
          version?: number
        }
        Update: {
          asset_id?: string
          classification?: string
          created_at?: string
          description?: string | null
          document_on?: string | null
          document_type?: string
          id?: string
          mime_type?: string
          name?: string
          size_bytes?: number
          status?: string
          storage_path?: string
          uploaded_by?: string | null
          valid_until?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "asset_documents_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_evidence: {
        Row: {
          asset_id: string
          captured_at: string
          created_at: string
          description: string | null
          evidence_type: string
          id: string
          integrity_hash: string
          process_id: string | null
          process_type: string
          storage_path: string
          title: string
          uploaded_by: string | null
        }
        Insert: {
          asset_id: string
          captured_at: string
          created_at?: string
          description?: string | null
          evidence_type: string
          id?: string
          integrity_hash: string
          process_id?: string | null
          process_type: string
          storage_path: string
          title: string
          uploaded_by?: string | null
        }
        Update: {
          asset_id?: string
          captured_at?: string
          created_at?: string
          description?: string | null
          evidence_type?: string
          id?: string
          integrity_hash?: string
          process_id?: string | null
          process_type?: string
          storage_path?: string
          title?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "asset_evidence_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_evidence_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_history: {
        Row: {
          actor_id: string | null
          asset_id: string
          correlation_id: string
          created_at: string
          description: string
          event_type: string
          id: string
          new_status: Database["public"]["Enums"]["asset_status"] | null
          origin: string
          previous_status: Database["public"]["Enums"]["asset_status"] | null
          related_entity_id: string | null
          related_entity_type: string | null
          relevant_values: Json
        }
        Insert: {
          actor_id?: string | null
          asset_id: string
          correlation_id?: string
          created_at?: string
          description: string
          event_type: string
          id?: string
          new_status?: Database["public"]["Enums"]["asset_status"] | null
          origin?: string
          previous_status?: Database["public"]["Enums"]["asset_status"] | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          relevant_values?: Json
        }
        Update: {
          actor_id?: string | null
          asset_id?: string
          correlation_id?: string
          created_at?: string
          description?: string
          event_type?: string
          id?: string
          new_status?: Database["public"]["Enums"]["asset_status"] | null
          origin?: string
          previous_status?: Database["public"]["Enums"]["asset_status"] | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          relevant_values?: Json
        }
        Relationships: [
          {
            foreignKeyName: "asset_history_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_history_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_license_assignments: {
        Row: {
          asset_id: string
          created_at: string
          created_by: string | null
          id: string
          license_id: string
          quantity: number
          starts_on: string | null
          unlinked_on: string | null
        }
        Insert: {
          asset_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          license_id: string
          quantity?: number
          starts_on?: string | null
          unlinked_on?: string | null
        }
        Update: {
          asset_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          license_id?: string
          quantity?: number
          starts_on?: string | null
          unlinked_on?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "asset_license_assignments_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_license_assignments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_license_assignments_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_log_entries: {
        Row: {
          asset_id: string
          author_id: string | null
          closed_at: string | null
          created_at: string
          detail: string
          due_at: string | null
          entry_type: string
          follow_up_status: string
          id: string
          responsible_id: string | null
          subject: string
          updated_at: string
        }
        Insert: {
          asset_id: string
          author_id?: string | null
          closed_at?: string | null
          created_at?: string
          detail: string
          due_at?: string | null
          entry_type: string
          follow_up_status?: string
          id?: string
          responsible_id?: string | null
          subject: string
          updated_at?: string
        }
        Update: {
          asset_id?: string
          author_id?: string | null
          closed_at?: string | null
          created_at?: string
          detail?: string
          due_at?: string | null
          entry_type?: string
          follow_up_status?: string
          id?: string
          responsible_id?: string | null
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_log_entries_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_log_entries_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_log_entries_responsible_id_fkey"
            columns: ["responsible_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_maintenances: {
        Row: {
          asset_id: string
          closed_at: string | null
          cost: number | null
          created_at: string
          currency: string
          diagnosis: string | null
          expected_return_on: string | null
          id: string
          next_maintenance_on: string | null
          previous_asset_status: Database["public"]["Enums"]["asset_status"]
          provider_id: string | null
          reason: string
          requested_at: string
          responsible_id: string | null
          result_status: Database["public"]["Enums"]["asset_status"] | null
          started_at: string | null
          status: Database["public"]["Enums"]["maintenance_status"]
          type: Database["public"]["Enums"]["maintenance_type"]
          updated_at: string
          work_performed: string | null
        }
        Insert: {
          asset_id: string
          closed_at?: string | null
          cost?: number | null
          created_at?: string
          currency?: string
          diagnosis?: string | null
          expected_return_on?: string | null
          id?: string
          next_maintenance_on?: string | null
          previous_asset_status: Database["public"]["Enums"]["asset_status"]
          provider_id?: string | null
          reason: string
          requested_at?: string
          responsible_id?: string | null
          result_status?: Database["public"]["Enums"]["asset_status"] | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["maintenance_status"]
          type: Database["public"]["Enums"]["maintenance_type"]
          updated_at?: string
          work_performed?: string | null
        }
        Update: {
          asset_id?: string
          closed_at?: string | null
          cost?: number | null
          created_at?: string
          currency?: string
          diagnosis?: string | null
          expected_return_on?: string | null
          id?: string
          next_maintenance_on?: string | null
          previous_asset_status?: Database["public"]["Enums"]["asset_status"]
          provider_id?: string | null
          reason?: string
          requested_at?: string
          responsible_id?: string | null
          result_status?: Database["public"]["Enums"]["asset_status"] | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["maintenance_status"]
          type?: Database["public"]["Enums"]["maintenance_type"]
          updated_at?: string
          work_performed?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "asset_maintenances_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_maintenances_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_maintenances_responsible_id_fkey"
            columns: ["responsible_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_observations: {
        Row: {
          active: boolean
          asset_id: string
          author_id: string | null
          category: string
          change_reason: string | null
          created_at: string
          id: string
          observation: string
          updated_at: string
          visibility: string
        }
        Insert: {
          active?: boolean
          asset_id: string
          author_id?: string | null
          category: string
          change_reason?: string | null
          created_at?: string
          id?: string
          observation: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          active?: boolean
          asset_id?: string
          author_id?: string | null
          category?: string
          change_reason?: string | null
          created_at?: string
          id?: string
          observation?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_observations_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_observations_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_relations: {
        Row: {
          active: boolean
          asset_id: string
          created_at: string
          created_by: string | null
          description: string | null
          direction: string
          ends_on: string | null
          id: string
          related_entity_id: string
          related_entity_type: string
          relation_type: string
          starts_on: string | null
        }
        Insert: {
          active?: boolean
          asset_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          direction?: string
          ends_on?: string | null
          id?: string
          related_entity_id: string
          related_entity_type: string
          relation_type: string
          starts_on?: string | null
        }
        Update: {
          active?: boolean
          asset_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          direction?: string
          ends_on?: string | null
          id?: string
          related_entity_id?: string
          related_entity_type?: string
          relation_type?: string
          starts_on?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "asset_relations_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_relations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_software: {
        Row: {
          asset_id: string
          created_at: string
          created_by: string | null
          id: string
          installed_on: string | null
          name: string
          requires_license: boolean
          software_type: string
          status: string
          technical_notes: string | null
          updated_at: string
          version: string | null
        }
        Insert: {
          asset_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          installed_on?: string | null
          name: string
          requires_license?: boolean
          software_type: string
          status?: string
          technical_notes?: string | null
          updated_at?: string
          version?: string | null
        }
        Update: {
          asset_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          installed_on?: string | null
          name?: string
          requires_license?: boolean
          software_type?: string
          status?: string
          technical_notes?: string | null
          updated_at?: string
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "asset_software_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_software_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_types: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          name: string
          technical_schema: Json
          updated_at: string
        }
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          name: string
          technical_schema?: Json
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          name?: string
          technical_schema?: Json
          updated_at?: string
        }
        Relationships: []
      }
      asset_warranties: {
        Row: {
          asset_id: string
          contract_reference: string | null
          coverage: string
          created_at: string
          exclusions: string | null
          expires_on: string
          id: string
          provider_id: string | null
          starts_on: string
          updated_at: string
          warranty_type: string
        }
        Insert: {
          asset_id: string
          contract_reference?: string | null
          coverage: string
          created_at?: string
          exclusions?: string | null
          expires_on: string
          id?: string
          provider_id?: string | null
          starts_on: string
          updated_at?: string
          warranty_type: string
        }
        Update: {
          asset_id?: string
          contract_reference?: string | null
          coverage?: string
          created_at?: string
          exclusions?: string | null
          expires_on?: string
          id?: string
          provider_id?: string | null
          starts_on?: string
          updated_at?: string
          warranty_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_warranties_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_warranties_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      assets: {
        Row: {
          acquired_on: string | null
          acquisition_cost: number | null
          acquisition_provider_id: string | null
          archived_at: string | null
          area_id: string | null
          asset_type_id: string
          brand: string
          created_at: string
          created_by: string | null
          currency: string
          id: string
          inventory_number: string
          location_id: string | null
          model: string
          name: string
          operation_notes: string | null
          retired_at: string | null
          retired_by: string | null
          retirement_notes: string | null
          retirement_reason: string | null
          serial_number: string | null
          status: Database["public"]["Enums"]["asset_status"]
          technical_profile: Json
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          acquired_on?: string | null
          acquisition_cost?: number | null
          acquisition_provider_id?: string | null
          archived_at?: string | null
          area_id?: string | null
          asset_type_id: string
          brand: string
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          inventory_number: string
          location_id?: string | null
          model: string
          name: string
          operation_notes?: string | null
          retired_at?: string | null
          retired_by?: string | null
          retirement_notes?: string | null
          retirement_reason?: string | null
          serial_number?: string | null
          status?: Database["public"]["Enums"]["asset_status"]
          technical_profile?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          acquired_on?: string | null
          acquisition_cost?: number | null
          acquisition_provider_id?: string | null
          archived_at?: string | null
          area_id?: string | null
          asset_type_id?: string
          brand?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          inventory_number?: string
          location_id?: string | null
          model?: string
          name?: string
          operation_notes?: string | null
          retired_at?: string | null
          retired_by?: string | null
          retirement_notes?: string | null
          retirement_reason?: string | null
          serial_number?: string | null
          status?: Database["public"]["Enums"]["asset_status"]
          technical_profile?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assets_acquisition_provider_id_fkey"
            columns: ["acquisition_provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_asset_type_id_fkey"
            columns: ["asset_type_id"]
            isOneToOne: false
            referencedRelation: "asset_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_retired_by_fkey"
            columns: ["retired_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      licenses: {
        Row: {
          active: boolean
          account_reference: string | null
          amount: number | null
          auto_renew: boolean
          billing_cycle: string
          created_at: string
          currency: string
          expires_on: string | null
          id: string
          kind: string
          modality: string
          next_payment_on: string | null
          notes: string | null
          notice_days: number
          product: string
          provider_id: string | null
          secure_reference: string | null
          starts_on: string | null
          total_quantity: number
          updated_at: string
        }
        Insert: {
          active?: boolean
          account_reference?: string | null
          amount?: number | null
          auto_renew?: boolean
          billing_cycle?: string
          created_at?: string
          currency?: string
          expires_on?: string | null
          id?: string
          kind?: string
          modality: string
          next_payment_on?: string | null
          notes?: string | null
          notice_days?: number
          product: string
          provider_id?: string | null
          secure_reference?: string | null
          starts_on?: string | null
          total_quantity?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          account_reference?: string | null
          amount?: number | null
          auto_renew?: boolean
          billing_cycle?: string
          created_at?: string
          currency?: string
          expires_on?: string | null
          id?: string
          kind?: string
          modality?: string
          next_payment_on?: string | null
          notes?: string | null
          notice_days?: number
          product?: string
          provider_id?: string | null
          secure_reference?: string | null
          starts_on?: string | null
          total_quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "licenses_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      license_renewals: {
        Row: {
          amount: number | null
          created_at: string
          created_by: string | null
          currency: string
          id: string
          license_id: string
          notes: string | null
          paid_on: string
          payment_reference: string | null
          period_ends_on: string | null
          period_starts_on: string | null
        }
        Insert: {
          amount?: number | null
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          license_id: string
          notes?: string | null
          paid_on: string
          payment_reference?: string | null
          period_ends_on?: string | null
          period_starts_on?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          license_id?: string
          notes?: string | null
          paid_on?: string
          payment_reference?: string | null
          period_ends_on?: string | null
          period_starts_on?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "license_renewals_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "license_renewals_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      locations: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      people: {
        Row: {
          active: boolean
          area_id: string | null
          created_at: string
          email: string | null
          employee_number: string | null
          full_name: string
          id: string
          location_id: string | null
          updated_at: string
        }
        Insert: {
          active?: boolean
          area_id?: string | null
          created_at?: string
          email?: string | null
          employee_number?: string | null
          full_name: string
          id?: string
          location_id?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          area_id?: string | null
          created_at?: string
          email?: string | null
          employee_number?: string | null
          full_name?: string
          id?: string
          location_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "people_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "people_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active: boolean
          created_at: string
          display_name: string
          id: string
          role: Database["public"]["Enums"]["portal_role"]
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          display_name: string
          id: string
          role?: Database["public"]["Enums"]["portal_role"]
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          display_name?: string
          id?: string
          role?: Database["public"]["Enums"]["portal_role"]
          updated_at?: string
        }
        Relationships: []
      }
      user_import_batch_items: {
        Row: {
          area_id: string | null
          area_name: string | null
          batch_id: string
          created_at: string
          email: string | null
          employee_number: string
          full_name: string
          id: string
          location_id: string | null
          location_name: string | null
          person_id: string
          row_number: number
        }
        Insert: {
          area_id?: string | null
          area_name?: string | null
          batch_id: string
          created_at?: string
          email?: string | null
          employee_number: string
          full_name: string
          id?: string
          location_id?: string | null
          location_name?: string | null
          person_id: string
          row_number: number
        }
        Update: {
          area_id?: string | null
          area_name?: string | null
          batch_id?: string
          created_at?: string
          email?: string | null
          employee_number?: string
          full_name?: string
          id?: string
          location_id?: string | null
          location_name?: string | null
          person_id?: string
          row_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_import_batch_items_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_import_batch_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "user_import_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_import_batch_items_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_import_batch_items_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      user_import_batches: {
        Row: {
          created_at: string
          created_count: number
          file_name: string
          file_sha256: string
          id: string
          imported_by: string
          total_rows: number
          unchanged_count: number
          updated_count: number
        }
        Insert: {
          created_at?: string
          created_count: number
          file_name: string
          file_sha256: string
          id?: string
          imported_by: string
          total_rows: number
          unchanged_count?: number
          updated_count?: number
        }
        Update: {
          created_at?: string
          created_count?: number
          file_name?: string
          file_sha256?: string
          id?: string
          imported_by?: string
          total_rows?: number
          unchanged_count?: number
          updated_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_import_batches_imported_by_fkey"
            columns: ["imported_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_contacts: {
        Row: {
          active: boolean
          created_at: string
          email: string | null
          id: string
          is_primary: boolean
          name: string
          phone: string | null
          provider_id: string
          role: string | null
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          name: string
          phone?: string | null
          provider_id: string
          role?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          name?: string
          phone?: string | null
          provider_id?: string
          role?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_contacts_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_offerings: {
        Row: {
          active: boolean
          brand_platform: string | null
          category: string
          created_at: string
          description: string | null
          id: string
          name: string
          offering_type: string
          provider_id: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          brand_platform?: string | null
          category: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          offering_type: string
          provider_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          brand_platform?: string | null
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          offering_type?: string
          provider_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_offerings_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      providers: {
        Row: {
          active: boolean
          contact_name: string | null
          created_at: string
          email: string | null
          id: string
          legal_name: string | null
          name: string
          notes: string | null
          phone: string | null
          tax_id: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          active?: boolean
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          tax_id?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          active?: boolean
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          legal_name?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          tax_id?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      record_license_renewal: {
        Args: {
          p_amount: number | null
          p_currency: string
          p_license_id: string
          p_notes: string | null
          p_paid_on: string
          p_payment_reference: string | null
          p_period_ends_on: string | null
          p_period_starts_on: string | null
        }
        Returns: string
      }
      import_people_batch: {
        Args: {
          p_file_name: string
          p_file_sha256: string
          p_rows: Json
        }
        Returns: string
      }
      is_valid_asset_transition: {
        Args: {
          next_status: Database["public"]["Enums"]["asset_status"]
          previous_status: Database["public"]["Enums"]["asset_status"]
        }
        Returns: boolean
      }
    }
    Enums: {
      asset_status:
        | "reception"
        | "registered"
        | "preparing"
        | "available"
        | "assigned"
        | "in_operation"
        | "maintenance"
        | "reassignment"
        | "replacement"
        | "retired"
      assignment_status: "active" | "returned" | "reassigned"
      maintenance_status: "open" | "in_progress" | "closed" | "cancelled"
      maintenance_type: "preventive" | "corrective"
      portal_role: "superadmin" | "administrator" | "it_manager" | "it_technician" | "viewer"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      asset_status: [
        "reception",
        "registered",
        "preparing",
        "available",
        "assigned",
        "in_operation",
        "maintenance",
        "reassignment",
        "replacement",
        "retired",
      ],
      assignment_status: ["active", "returned", "reassigned"],
      maintenance_status: ["open", "in_progress", "closed", "cancelled"],
      maintenance_type: ["preventive", "corrective"],
      portal_role: ["superadmin", "administrator", "it_manager", "it_technician", "viewer"],
    },
  },
} as const

