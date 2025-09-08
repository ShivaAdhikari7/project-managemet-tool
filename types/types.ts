// export type ProjectStatus =
//   | "not_started"
//   | "in_progress"
//   | "completed"
//   | "on_hold";
// export type ProjectHealth = "on_track" | "at_risk" | "off_track";
// export type Priority = "low" | "medium" | "high";
// export type CardActionType = "created" | "updated" | "moved" | "archived";
// export type CardStatus = "active" | "completed" | "archived";

// export interface TUser {
//   id: string;
//   name?: string;
//   email?: string;
//   imageUrl?: string;
//   createdAt: number;
// }

// export interface Project {
//   id: string;
//   name: string;
//   description: string;
//   project_manager?: UserRef | null;
//   team_members: UserRef[];
//   start_date: string;
//   end_date?: string | null;
//   estimated_duration_days: number;
//   project_status: ProjectStatus;
//   project_health: ProjectHealth;
//   priority: Priority;
//   completion_percentage: number;
//   is_archived: boolean;
//   created_by: UserRef;
//   created_at: string;
//   updated_at: string;
// }

// export interface Task {
//   id: string;
//   title: string;
//   description?: string;
//   status: string;
//   dueDate: string | null;
//   subtasks?: Subtask[];
//   customFields?: CustomField[];
//   createdAt: string;
// }

// export interface Subtask {
//   id: string;
//   title: string;
//   completed: boolean;
// }

// export interface CustomField {
//   id: string;
//   name: string;
//   value: string;
// }

// export interface Column {
//   id: string;
//   title: string;
//   tasks: Task[];
//   color?: string;
// }

// export interface UserRef {
//   id: number;
//   email: string;
// }

// export interface User {
//   id: number;
//   username: string;
//   email: string;
//   google_id?: string | null;
//   is_staff: boolean;
//   is_superuser: boolean;
//   is_active: boolean;
//   last_login?: string | null;
//   date_joined: string;
// }

// export interface UserProfile {
//   user: UserRef;
//   avatar_url?: string | null;
//   phone_number?: string | null;
//   date_of_birth?: string | null;
//   bio?: string | null;
//   google_verified_email: boolean;
//   google_locale?: string | null;
//   created_at: string;
//   updated_at: string;
// }

// export interface AllowedUser {
//   allowed_user: string;
//   created_at: string;
// }

// export interface Board {
//   id: string;
//   name: string;
//   description: string;
//   created_by: UserRef;
//   members: UserRef[];
//   project: Project;
//   created_at: string;
//   updated_at: string;
//   is_archived: boolean;
// }

// export interface BoardList {
//   id: string;
//   name: string;
//   board: Board;
//   board_list_position: number;
//   is_archived: boolean;
//   created_at: string;
//   updated_at: string;
// }

// export interface Attachment {
//   id: string;
//   name: string;
//   file_url: string;
//   file_size: number;
//   file_type: string;
//   uploaded_by: UserRef;
//   created_at: string;
// }

// export interface Card {
//   id: string;
//   title: string;
//   description: string;
//   board_list: BoardList;
//   assigned_users: UserRef[];
//   labels: string[];
//   attachment: Attachment[];
//   card_position: number;
//   priority: Priority;
//   status: CardStatus;
//   due_date: string;
//   completed_at?: string | null;
//   created_by: UserRef;
//   is_archived: boolean;
//   created_at: string;
//   updated_at: string;
// }

// export interface CardChangeLog {
//   id: string;
//   card: Card;
//   user?: UserRef | null;
//   action_type: CardActionType;
//   action: string;
//   old_value: string;
//   new_value: string;
//   timestamp: string;
// }

// export interface CardComment {
//   id: string;
//   card: Card;
//   user: UserRef;
//   comment: string;
//   is_edited: boolean;
//   created_at: string;
//   updated_at: string;
//   parent_comment?: CardComment | null;
// }

// export interface CardChecklist {
//   id: string;
//   card: Card;
//   title: string;
//   is_completed: boolean;
//   position: number;
//   created_by: UserRef;
//   completed_by?: UserRef | null;
//   completed_at?: string | null;
//   created_at: string;
// }

// export interface Resource {
//   id: string;
//   title: string;
//   url: string;
//   images: string;
//   created_at: string;
//   updated_at: string;
// }
