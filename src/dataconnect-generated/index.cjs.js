const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'justiceforalldemo',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createPracticeAreaRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreatePracticeArea');
}
createPracticeAreaRef.operationName = 'CreatePracticeArea';
exports.createPracticeAreaRef = createPracticeAreaRef;

exports.createPracticeArea = function createPracticeArea(dc) {
  return executeMutation(createPracticeAreaRef(dc));
};

const listPracticeAreasRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListPracticeAreas');
}
listPracticeAreasRef.operationName = 'ListPracticeAreas';
exports.listPracticeAreasRef = listPracticeAreasRef;

exports.listPracticeAreas = function listPracticeAreas(dc) {
  return executeQuery(listPracticeAreasRef(dc));
};

const updateTestimonialRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateTestimonial', inputVars);
}
updateTestimonialRef.operationName = 'UpdateTestimonial';
exports.updateTestimonialRef = updateTestimonialRef;

exports.updateTestimonial = function updateTestimonial(dcOrVars, vars) {
  return executeMutation(updateTestimonialRef(dcOrVars, vars));
};

const listLawyersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListLawyers');
}
listLawyersRef.operationName = 'ListLawyers';
exports.listLawyersRef = listLawyersRef;

exports.listLawyers = function listLawyers(dc) {
  return executeQuery(listLawyersRef(dc));
};
