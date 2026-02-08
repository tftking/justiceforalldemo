import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'justiceforalldemo',
  location: 'us-east4'
};

export const createPracticeAreaRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreatePracticeArea');
}
createPracticeAreaRef.operationName = 'CreatePracticeArea';

export function createPracticeArea(dc) {
  return executeMutation(createPracticeAreaRef(dc));
}

export const listPracticeAreasRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListPracticeAreas');
}
listPracticeAreasRef.operationName = 'ListPracticeAreas';

export function listPracticeAreas(dc) {
  return executeQuery(listPracticeAreasRef(dc));
}

export const updateTestimonialRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateTestimonial', inputVars);
}
updateTestimonialRef.operationName = 'UpdateTestimonial';

export function updateTestimonial(dcOrVars, vars) {
  return executeMutation(updateTestimonialRef(dcOrVars, vars));
}

export const listLawyersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListLawyers');
}
listLawyersRef.operationName = 'ListLawyers';

export function listLawyers(dc) {
  return executeQuery(listLawyersRef(dc));
}

