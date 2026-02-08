import { CreatePracticeAreaData, ListPracticeAreasData, UpdateTestimonialData, UpdateTestimonialVariables, ListLawyersData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreatePracticeArea(options?: useDataConnectMutationOptions<CreatePracticeAreaData, FirebaseError, void>): UseDataConnectMutationResult<CreatePracticeAreaData, undefined>;
export function useCreatePracticeArea(dc: DataConnect, options?: useDataConnectMutationOptions<CreatePracticeAreaData, FirebaseError, void>): UseDataConnectMutationResult<CreatePracticeAreaData, undefined>;

export function useListPracticeAreas(options?: useDataConnectQueryOptions<ListPracticeAreasData>): UseDataConnectQueryResult<ListPracticeAreasData, undefined>;
export function useListPracticeAreas(dc: DataConnect, options?: useDataConnectQueryOptions<ListPracticeAreasData>): UseDataConnectQueryResult<ListPracticeAreasData, undefined>;

export function useUpdateTestimonial(options?: useDataConnectMutationOptions<UpdateTestimonialData, FirebaseError, UpdateTestimonialVariables>): UseDataConnectMutationResult<UpdateTestimonialData, UpdateTestimonialVariables>;
export function useUpdateTestimonial(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateTestimonialData, FirebaseError, UpdateTestimonialVariables>): UseDataConnectMutationResult<UpdateTestimonialData, UpdateTestimonialVariables>;

export function useListLawyers(options?: useDataConnectQueryOptions<ListLawyersData>): UseDataConnectQueryResult<ListLawyersData, undefined>;
export function useListLawyers(dc: DataConnect, options?: useDataConnectQueryOptions<ListLawyersData>): UseDataConnectQueryResult<ListLawyersData, undefined>;
