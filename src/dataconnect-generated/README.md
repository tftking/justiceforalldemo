# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListPracticeAreas*](#listpracticeareas)
  - [*ListLawyers*](#listlawyers)
- [**Mutations**](#mutations)
  - [*CreatePracticeArea*](#createpracticearea)
  - [*UpdateTestimonial*](#updatetestimonial)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListPracticeAreas
You can execute the `ListPracticeAreas` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listPracticeAreas(): QueryPromise<ListPracticeAreasData, undefined>;

interface ListPracticeAreasRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListPracticeAreasData, undefined>;
}
export const listPracticeAreasRef: ListPracticeAreasRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listPracticeAreas(dc: DataConnect): QueryPromise<ListPracticeAreasData, undefined>;

interface ListPracticeAreasRef {
  ...
  (dc: DataConnect): QueryRef<ListPracticeAreasData, undefined>;
}
export const listPracticeAreasRef: ListPracticeAreasRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listPracticeAreasRef:
```typescript
const name = listPracticeAreasRef.operationName;
console.log(name);
```

### Variables
The `ListPracticeAreas` query has no variables.
### Return Type
Recall that executing the `ListPracticeAreas` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListPracticeAreasData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListPracticeAreasData {
  practiceAreas: ({
    id: UUIDString;
    name: string;
    description: string;
  } & PracticeArea_Key)[];
}
```
### Using `ListPracticeAreas`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listPracticeAreas } from '@dataconnect/generated';


// Call the `listPracticeAreas()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listPracticeAreas();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listPracticeAreas(dataConnect);

console.log(data.practiceAreas);

// Or, you can use the `Promise` API.
listPracticeAreas().then((response) => {
  const data = response.data;
  console.log(data.practiceAreas);
});
```

### Using `ListPracticeAreas`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listPracticeAreasRef } from '@dataconnect/generated';


// Call the `listPracticeAreasRef()` function to get a reference to the query.
const ref = listPracticeAreasRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listPracticeAreasRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.practiceAreas);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.practiceAreas);
});
```

## ListLawyers
You can execute the `ListLawyers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listLawyers(): QueryPromise<ListLawyersData, undefined>;

interface ListLawyersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListLawyersData, undefined>;
}
export const listLawyersRef: ListLawyersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listLawyers(dc: DataConnect): QueryPromise<ListLawyersData, undefined>;

interface ListLawyersRef {
  ...
  (dc: DataConnect): QueryRef<ListLawyersData, undefined>;
}
export const listLawyersRef: ListLawyersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listLawyersRef:
```typescript
const name = listLawyersRef.operationName;
console.log(name);
```

### Variables
The `ListLawyers` query has no variables.
### Return Type
Recall that executing the `ListLawyers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListLawyersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListLawyersData {
  lawyers: ({
    id: UUIDString;
    firstName: string;
    lastName: string;
    title: string;
    email: string;
  } & Lawyer_Key)[];
}
```
### Using `ListLawyers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listLawyers } from '@dataconnect/generated';


// Call the `listLawyers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listLawyers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listLawyers(dataConnect);

console.log(data.lawyers);

// Or, you can use the `Promise` API.
listLawyers().then((response) => {
  const data = response.data;
  console.log(data.lawyers);
});
```

### Using `ListLawyers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listLawyersRef } from '@dataconnect/generated';


// Call the `listLawyersRef()` function to get a reference to the query.
const ref = listLawyersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listLawyersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.lawyers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.lawyers);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreatePracticeArea
You can execute the `CreatePracticeArea` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createPracticeArea(): MutationPromise<CreatePracticeAreaData, undefined>;

interface CreatePracticeAreaRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreatePracticeAreaData, undefined>;
}
export const createPracticeAreaRef: CreatePracticeAreaRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createPracticeArea(dc: DataConnect): MutationPromise<CreatePracticeAreaData, undefined>;

interface CreatePracticeAreaRef {
  ...
  (dc: DataConnect): MutationRef<CreatePracticeAreaData, undefined>;
}
export const createPracticeAreaRef: CreatePracticeAreaRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createPracticeAreaRef:
```typescript
const name = createPracticeAreaRef.operationName;
console.log(name);
```

### Variables
The `CreatePracticeArea` mutation has no variables.
### Return Type
Recall that executing the `CreatePracticeArea` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreatePracticeAreaData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreatePracticeAreaData {
  practiceArea_insert: PracticeArea_Key;
}
```
### Using `CreatePracticeArea`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createPracticeArea } from '@dataconnect/generated';


// Call the `createPracticeArea()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createPracticeArea();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createPracticeArea(dataConnect);

console.log(data.practiceArea_insert);

// Or, you can use the `Promise` API.
createPracticeArea().then((response) => {
  const data = response.data;
  console.log(data.practiceArea_insert);
});
```

### Using `CreatePracticeArea`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createPracticeAreaRef } from '@dataconnect/generated';


// Call the `createPracticeAreaRef()` function to get a reference to the mutation.
const ref = createPracticeAreaRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createPracticeAreaRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.practiceArea_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.practiceArea_insert);
});
```

## UpdateTestimonial
You can execute the `UpdateTestimonial` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTestimonial(vars: UpdateTestimonialVariables): MutationPromise<UpdateTestimonialData, UpdateTestimonialVariables>;

interface UpdateTestimonialRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTestimonialVariables): MutationRef<UpdateTestimonialData, UpdateTestimonialVariables>;
}
export const updateTestimonialRef: UpdateTestimonialRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTestimonial(dc: DataConnect, vars: UpdateTestimonialVariables): MutationPromise<UpdateTestimonialData, UpdateTestimonialVariables>;

interface UpdateTestimonialRef {
  ...
  (dc: DataConnect, vars: UpdateTestimonialVariables): MutationRef<UpdateTestimonialData, UpdateTestimonialVariables>;
}
export const updateTestimonialRef: UpdateTestimonialRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTestimonialRef:
```typescript
const name = updateTestimonialRef.operationName;
console.log(name);
```

### Variables
The `UpdateTestimonial` mutation requires an argument of type `UpdateTestimonialVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTestimonialVariables {
  id: UUIDString;
  isApproved: boolean;
}
```
### Return Type
Recall that executing the `UpdateTestimonial` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTestimonialData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTestimonialData {
  testimonial_update?: Testimonial_Key | null;
}
```
### Using `UpdateTestimonial`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTestimonial, UpdateTestimonialVariables } from '@dataconnect/generated';

// The `UpdateTestimonial` mutation requires an argument of type `UpdateTestimonialVariables`:
const updateTestimonialVars: UpdateTestimonialVariables = {
  id: ..., 
  isApproved: ..., 
};

// Call the `updateTestimonial()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTestimonial(updateTestimonialVars);
// Variables can be defined inline as well.
const { data } = await updateTestimonial({ id: ..., isApproved: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTestimonial(dataConnect, updateTestimonialVars);

console.log(data.testimonial_update);

// Or, you can use the `Promise` API.
updateTestimonial(updateTestimonialVars).then((response) => {
  const data = response.data;
  console.log(data.testimonial_update);
});
```

### Using `UpdateTestimonial`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTestimonialRef, UpdateTestimonialVariables } from '@dataconnect/generated';

// The `UpdateTestimonial` mutation requires an argument of type `UpdateTestimonialVariables`:
const updateTestimonialVars: UpdateTestimonialVariables = {
  id: ..., 
  isApproved: ..., 
};

// Call the `updateTestimonialRef()` function to get a reference to the mutation.
const ref = updateTestimonialRef(updateTestimonialVars);
// Variables can be defined inline as well.
const ref = updateTestimonialRef({ id: ..., isApproved: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTestimonialRef(dataConnect, updateTestimonialVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.testimonial_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.testimonial_update);
});
```

