import type { GradeModel } from "./GradeModel";

export interface MeanModel {
    sum: GradeModel;
    grades: {
        name: string;
        weight: number;
    }[];
}