import { StyleSheet } from "react-native";
import { Colors } from "./Colors";
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';


export const TextStyles = StyleSheet.create({

    // FontSize 16 Regular
    R16N20: {
        fontSize: hp(2),
        color: Colors.Neutral20,
        fontWeight: "400",
    },

    // FontSize 16 Bold
    R16N10: {
        fontSize: hp(2),
        color: Colors.Neutral100,
        fontWeight: "bold",
    },

    // FontSize 16 Weight 500
    F16Weight500N40: {
        fontSize: hp(2),
        color: Colors.Neutral40,
        fontWeight: "500",
    },
    F16Weight500N50: {
        fontSize: hp(2),
        color: Colors.Neutral50,
        fontWeight: "500",
    },
    F16Weight500Blue: {
        fontSize: hp(2),
        color: Colors.PrimaryBlue,
        fontWeight: "500",
    },

    // FontSize 20 Regular
    R20N10: {
        fontSize: hp(2.5),
        color: Colors.Neutral10,
        fontWeight: "400",
    },

    // FontSize 32 Bold
    B32N10: {
        fontSize: hp(4),
        color: Colors.Neutral10,
        fontWeight: "bold",
    },

});