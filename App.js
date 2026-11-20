import {StatusBar} from 'expo-status-bar';
import {StyleSheet, Text, View,Button, SectionList, TouchableOpacity, Alert, Image} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const datasource = [
    {
        data: [
            {
                key: 'First Care Activating Serum',
                icon: 'bottle-droplet',
                use: 'Best for Both Day and Night uses.',
                image: 'https://www.koyocosmetics.com.au/wp-content/uploads/2020/12/sulwhasoo_first_care_activating_serum_90ml.jpg'
            },
            {
                key: 'Lumiwise Ampoule Serum',
                icon: 'bottle-droplet',
                use: 'Best for Both Day and Night uses.',
                image: 'https://th.sulwhasoo.com/cdn/shop/files/TN-2025-LM1-1.jpg?v=1775101455'
            }
        ],
        title: 'Sulwhasoo', bgcolor: 'coral'
    },
    {
        data: [
            {
                key: 'Advanced Night Repair Serum Duo',
                icon: 'bottle-droplet',
                use: 'Best for Night uses.',
                image: 'https://www.faces.sa/dw/image/v2/BJSM_PRD/on/demandware.static/-/Sites-faces-master-catalog/default/dw90b4966f/images/010916814429_2.jpg?sw=800&sh=800'
            },
            {
                key: 'Advanced Night Repair Eye Gel-Cream',
                icon: 'prescription-bottle',
                use: 'Best for Both Day and Night uses.',
                image: 'https://image-optimizer-reg.production.sephora-asia.net/images/product_images/zoom_7_Product_887167588509-LAUDER-Advanced-Night-Repair-Eye-Supercharged-Gel-Creme-Synchronize_37e58327b0cbacc6d7d72342ba3dc65ce02abaeb_1656043866.png'
            }
        ],
        title: 'Estée Lauder', bgcolor: 'brown'
    },
    {
        data: [
            {
                key: 'Original Repair Essence',
                icon: 'bottle-droplet',
                use: 'Best for Both Day and Night uses.',
                image: 'https://bestseasonsbeauty.com/cdn/shop/files/nn.jpg?v=1711938492&width=1500'
            },
            {
                key: 'Advanced Firming Nourishing Light Cream',
                icon: 'prescription-bottle',
                use: 'Best for Night uses.',
                image: 'https://tse2.mm.bing.net/th/id/OIP.Ar894B5legQxoWGwFrDhVAAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3'
            }
        ],
        title: 'Proya', bgcolor: 'blue'
    },
    {
        data: [
            {
                key: 'Facial Treatment Mask',
                icon: 'face-smile',
                use:  'Best for Night uses.',
                image: 'https://images.ctfassets.net/ety4hqvfnjnx/53TREl0RKPEFBBXyeXeoGT/88c65dad27ead0e181b97763bfef49b8/FTM-Crystal-Clear-Skin-PC.jpg?fm=webp&w=3840&q=90'
            },
            {
                key: 'Facial Treatment Essence',
                icon: 'bottle-droplet',
                use: 'Best for Both Day and Night uses.',
                image: 'https://images.ctfassets.net/ety4hqvfnjnx/5O34xTMzgLyskHG1b0LfZR/f47ab39024ab205c653f3de984abe0e6/FTE-90-Percent-Pitera-for_CCS-PC.jpg?fm=webp&w=3840&q=90'
            }
        ],
        title: 'SK-II', bgcolor: 'red'
    }
];


const renderItem = ({item}) => {
    return (
        <TouchableOpacity
            style={styles.productBox}
            onPress={() => {
                Alert.alert(item.key + ' selected! ' + item.use );
            }}>

            <View style={styles.productInfo}>
                <FontAwesome6 name={item.icon} size={25} color="black"/>
                <Text style={styles.productName}>
                    {item.key}
                </Text>
            </View>
            <Image
                source={{uri: item.image}}
                style={styles.productImage}
                resizeMode="contain"
            />
        </TouchableOpacity>
    );
};

export default function App() {
    return (
        <View style={styles.container}>

            <View style={styles.buttonBox}>
                <Text style={styles.title}>L10 Skincare Products</Text>
                <Button
                    title="ADD PRODUCT"
                    onPress={() => {
                        Alert.alert('Add Product', 'Coming soon!');
                    }}
                />
            </View>

            <SectionList
                sections={datasource}
                renderItem={renderItem}
                keyExtractor={(item) => item.key}
                renderSectionHeader={({section}) => (
                    <Text
                        style={[
                            styles.headerText,
                            {backgroundColor: section.bgcolor}
                        ]}>
                        {section.title}
                    </Text>
                )}
            />

            <StatusBar style="auto" />

        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAF9F6',
        padding: 10,
        paddingTop: 35
    },

    buttonBox: {
        marginBottom: 15
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10
    },

    productBox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFF5F5',
        borderWidth: 1,
        borderColor: '#DDDDDD',
        borderRadius: 10,
        padding: 10,
        marginBottom: 8
    },

    productInfo: {
        flex: 1,
        marginRight: 10,
        alignItems: 'flex-start'
    },

    productName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
        flexShrink: 1
    },

    productImage: {
        width: 110,
        height: 150,
        borderRadius: 8
    },

    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 10,
        padding: 10,
        color: 'white',
        borderRadius: 5
    }
});
