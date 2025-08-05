export const ADD_PRODUCT = 'ADD_PRODUCT';
export const DELETE_PRODUCT = 'DELETE_PRODUCT';
export const UPDATE_PRODUCT = 'UPDATE_PRODUCT';

export const addProduct = (product) => ({
  type: ADD_PRODUCT,
  payload: product,
});



export const deleteProdcut = (index) => ({
  type: DELETE_PRODUCT,
  payload: index,
});

export const updateProdcut = (index, updateProduct) => ({
  type: UPDATE_PRODUCT,
  payload: { index, updateProduct },
});
