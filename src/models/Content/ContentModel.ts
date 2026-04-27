import type { FreeTextModel } from "./FreeTextModel";
import type { GradeModel } from "./GradeModel";
import type { StudentGroupModel } from "./StudentGroupModel";

export interface ContentModel {
    title: string;
    author: string;
    content: GradeModel | FreeTextModel;
    group?: StudentGroupModel;
    comment?: string;
}