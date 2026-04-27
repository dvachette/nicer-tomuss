import type { GradeModel } from "./GradeModel";

export interface MeanModel {
    mean: GradeModel;
    grades: {
        name: string;
        weight: number;
    }[];
}