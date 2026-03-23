import { FlatList, View, StyleSheet, Button, Text, Alert } from "react-native";
import * as Contacts from 'expo-contacts';
import { useState } from "react";

export default function App() {
  const [contacts, setContacts] = useState([]);

  const getContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();

    if (status === 'granted') {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });

      if (data.length > 0) {
        setContacts(data);
      } else {
        Alert.alert('No contacts found');
      }
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text>
            {item.name} {item.phoneNumbers && item.phoneNumbers.length > 0
              ? item.phoneNumbers[0].number
              : ''}
          </Text>
        )}
      />  

      <Button title = "Get Contacts" onPress={getContacts} />
    </View>
            );
          }


      const styles = StyleSheet.create({
        container: {
        flex: 1,
      paddingTop: 50,
      paddingHorizontal: 10,
  },
});
