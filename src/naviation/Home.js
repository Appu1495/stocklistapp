import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, deleteProdcut, updateProdcut } from '../redux/action';

const Home = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [edit,setEdit] = useState(null)
  const dispatch = useDispatch();
  const productsSelector = useSelector(state => state.products);
 
  const addData = () => {
    
    const data = { name: name, price: price };

    if(edit != null){
        dispatch(updateProdcut(edit,data));
        setEdit(null)
    }else{
        dispatch(addProduct(data));
    }
    
    setName('');
    setPrice('');
  };

  const deleteData = (index) => {
    dispatch(deleteProdcut(index));
    setEdit(null)
    setName('');
    setPrice('');
  };

  const updateData = (index) =>{
    const data = productsSelector[index]
    setName(data.name)
    setPrice(data.price)
    setEdit(index)
  }
  return (
    <View style={{ flex: 1 }}>
      <TextInput placeholder="Enter name" onChangeText={setName} value={name} />
      <TextInput
        placeholder="Enter price"
        onChangeText={setPrice}
        value={price}
        keyboardType="numeric"
      />

      <TouchableOpacity onPress={addData}>
        <Text>Submit</Text>
      </TouchableOpacity>

      <FlatList
        data={productsSelector}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item,index }) => (
          <View style={{ margin: 20 }}>
            <Text>{item.name}</Text>
            <Text>{item.price}</Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 10,
              }}
            >
              <TouchableOpacity onPress={()=>deleteData(index)}>
                <Text>delete</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>updateData(index)}>
              <Text>update</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default Home;
