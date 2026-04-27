import type { TeacherModel } from "./TeacherModel";

export interface CourseModel {
    id: string;
    name: string;
    teachers: TeacherModel[];
}