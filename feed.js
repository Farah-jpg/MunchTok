import { Entypo, Feather, MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Dimensions,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const DATA = [
  {
    id: '1',
    uri: 'https://i.pinimg.com/736x/a7/24/22/a72422f1e25d3cd1af3d6b0602ec5b0c.jpg',
    caption: 'Sweet Donuts 🍩',
  },
  {
    id: '2',
    uri: 'https://tb-static.uber.com/prod/image-proc/processed_images/06213144f3773d9ef3e5c2ade1f8d37f/fb86662148be855d931b37d6c1e5fcbe.jpeg',
    caption: 'Delicious Pizza 🍕',
  },
  {
    id: '3',
    uri: 'https://i.pinimg.com/736x/a6/95/88/a695883ec2fa576951f9f92052d6e800.jpg',
    caption: 'Juicy Burger 🍔',
  },
];

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function HomeFeed() {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter data by search query
  const filteredData = DATA.filter((item) =>
    item.caption.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <View style={styles.postContainer}>
      <Image source={{ uri: item.uri }} style={styles.image} />
      <View style={styles.captionContainer}>
        <Text style={styles.caption}>{item.caption}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search food..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
      </View>

      {/* Feed */}
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={SCREEN_HEIGHT}
        snapToAlignment="start"
        style={{ flex: 1 }}
      />

      {/* Bottom Navigation Bar */}
      <View style={styles.navBar}>
        {/* Order Button on the left */}
        <TouchableOpacity style={styles.navButton} onPress={() => alert('Order pressed')}>
          {/* You can replace 'shopping-cart' with any icon you want */}
          <Feather name="shopping-cart" size={28} color="black" />
          <Text style={styles.navText}>Order</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton} onPress={() => alert('Home pressed')}>
          <Entypo name="home" size={28} color="black" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton} onPress={() => alert('Upload pressed')}>
          <Entypo name="plus" size={28} color="black" />
          <Text style={styles.navText}>Upload</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton} onPress={() => alert('Notifications pressed')}>
          <MaterialIcons name="notifications-none" size={28} color="black" />
          <Text style={styles.navText}>Alerts</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton} onPress={() => alert('Profile pressed')}>
          <Entypo name="user" size={28} color="black" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  searchContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  searchInput: {
    backgroundColor: '#eee',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 8,
    fontSize: 16,
  },
  postContainer: {
    height: SCREEN_HEIGHT,
    width: '100%',
  },
  image: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
  },
  captionContainer: {
    position: 'absolute',
    bottom: 40,
    left: 15,
    right: 15,
  },
  caption: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  navBar: {
    height: 70,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#333',
    backgroundColor: '#fff',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navButton: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    marginTop: 4,
    color: '#333',
  },
});