import type { GradeDetails } from "./GradeDetails";

export interface GradeModel {
    grade: number;
    outOf: number;
    title: string;
    rank: number;
    totalStudents: number;
    mean: number;
    median: number;
    details?: GradeDetails;
}