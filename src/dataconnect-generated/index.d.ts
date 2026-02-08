import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface ArticlePracticeArea_Key {
  articleId: UUIDString;
  practiceAreaId: UUIDString;
  __typename?: 'ArticlePracticeArea_Key';
}

export interface Article_Key {
  id: UUIDString;
  __typename?: 'Article_Key';
}

export interface CreatePracticeAreaData {
  practiceArea_insert: PracticeArea_Key;
}

export interface Lawyer_Key {
  id: UUIDString;
  __typename?: 'Lawyer_Key';
}

export interface ListLawyersData {
  lawyers: ({
    id: UUIDString;
    firstName: string;
    lastName: string;
    title: string;
    email: string;
  } & Lawyer_Key)[];
}

export interface ListPracticeAreasData {
  practiceAreas: ({
    id: UUIDString;
    name: string;
    description: string;
  } & PracticeArea_Key)[];
}

export interface PracticeArea_Key {
  id: UUIDString;
  __typename?: 'PracticeArea_Key';
}

export interface Testimonial_Key {
  id: UUIDString;
  __typename?: 'Testimonial_Key';
}

export interface UpdateTestimonialData {
  testimonial_update?: Testimonial_Key | null;
}

export interface UpdateTestimonialVariables {
  id: UUIDString;
  isApproved: boolean;
}

interface CreatePracticeAreaRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreatePracticeAreaData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreatePracticeAreaData, undefined>;
  operationName: string;
}
export const createPracticeAreaRef: CreatePracticeAreaRef;

export function createPracticeArea(): MutationPromise<CreatePracticeAreaData, undefined>;
export function createPracticeArea(dc: DataConnect): MutationPromise<CreatePracticeAreaData, undefined>;

interface ListPracticeAreasRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListPracticeAreasData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListPracticeAreasData, undefined>;
  operationName: string;
}
export const listPracticeAreasRef: ListPracticeAreasRef;

export function listPracticeAreas(): QueryPromise<ListPracticeAreasData, undefined>;
export function listPracticeAreas(dc: DataConnect): QueryPromise<ListPracticeAreasData, undefined>;

interface UpdateTestimonialRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTestimonialVariables): MutationRef<UpdateTestimonialData, UpdateTestimonialVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTestimonialVariables): MutationRef<UpdateTestimonialData, UpdateTestimonialVariables>;
  operationName: string;
}
export const updateTestimonialRef: UpdateTestimonialRef;

export function updateTestimonial(vars: UpdateTestimonialVariables): MutationPromise<UpdateTestimonialData, UpdateTestimonialVariables>;
export function updateTestimonial(dc: DataConnect, vars: UpdateTestimonialVariables): MutationPromise<UpdateTestimonialData, UpdateTestimonialVariables>;

interface ListLawyersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListLawyersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListLawyersData, undefined>;
  operationName: string;
}
export const listLawyersRef: ListLawyersRef;

export function listLawyers(): QueryPromise<ListLawyersData, undefined>;
export function listLawyers(dc: DataConnect): QueryPromise<ListLawyersData, undefined>;

