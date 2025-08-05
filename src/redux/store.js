import { createStore } from 'redux';
import prodcutReducer from './reducer';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Make sure this is installed
import { persistStore, persistReducer } from 'redux-persist';

const persistConfig ={
 key:'root',
 storage:AsyncStorage
}
const persistedReducer = persistReducer(persistConfig, prodcutReducer);

const store = createStore(persistedReducer);
const persistor = persistStore(store);

export { store, persistor };
