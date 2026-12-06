import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import MenuCard from '../components/menuCard';

const menu = [
  {
    id: '1',
    name: 'Burger',
    price: 250,
    details: 'Delicious chicken burger'
  },
  {
    id: '2',
    name: 'Pizza',
    price: 500,
    details: 'Cheese pizza'
  },
  {
    id: '3',
    name: 'Sandwich',
    price: 150
  },
  {
    id: '4',
    name: 'Fries',
    price: 120,
    details: 'Crispy potato fries'
  },
  {
    id: '5',
    name: 'Cold Drink',
    price: 100
  }
];

export default function HomeScreen() {

  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleOrder = (price: number) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Campus Cafe
      </Text>

      <Text style={styles.subtitle}>
        {menu.length} items on the menu
      </Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleOrder(item.price)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No items found
          </Text>
        }
      />

      <View style={styles.order}>
        <Text style={styles.orderText}>
          Items: {count}
        </Text>

        <Text style={styles.orderText}>
          Total: Rs. {total}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>
            Clear Order
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5E6',
    padding: 15
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'brown',
    textAlign: 'center',
    marginTop: 20
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    margin: 10
  },
  empty: {
    textAlign: 'center',
    fontSize: 18,
    marginTop: 30
  },
  order: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
  orderText: {
    fontSize: 18,
    fontWeight: 'bold',
    margin: 5
  },
  button: {
    backgroundColor: 'brown',
    padding: 12,
    borderRadius: 8,
    marginTop: 10
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold'
  }
});