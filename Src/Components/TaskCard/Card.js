import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Feather } from '@expo/vector-icons';

// Styles
import { Colors } from '../../Styles/Colors';

const CustomCard = ({
    title,
    description,
    priority,
    date,
    time,
    completed,
    onToggleComplete
}) => {
    // Function to get relative date label
    const getRelativeDateLabel = (date) => {
        if (!date) return '';

        const target = toDateObject(date);
        const today = new Date();
        const yesterday = new Date();
        const tomorrow = new Date();

        yesterday.setDate(today.getDate() - 1);
        tomorrow.setDate(today.getDate() + 1);

        const isSameDay = (d1, d2) =>
            d1.getDate() === d2.getDate() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getFullYear() === d2.getFullYear();

        if (isSameDay(target, today)) return 'Today at';
        if (isSameDay(target, tomorrow)) return 'Tomorrow';
        if (isSameDay(target, yesterday)) return 'Yesterday';

        return target.toLocaleDateString(); // fallback
    };
    const toDateObject = (val) => {
        if (val && typeof val.toDate === 'function') return val.toDate();
        return new Date(val);
    };

    // Function to get time label
    const formatTime = (time) => {
        const dateObj = toDateObject(time);
        return dateObj.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        });
    };

    const getPriorityStyle = (priority) => {
        const value = typeof priority === 'string' ? priority.toLowerCase() : '';
        switch (value) {
            case 'high':
                return { backgroundColor: '#f44336' };
            case 'medium':
                return { backgroundColor: '#ff9800' };
            case 'low':
                return { backgroundColor: '#4caf50' };
            default:
                return { backgroundColor: Colors.Neutral40 };
        }
    };

    return (
        <View style={styles.card}>
            {/* Left Tick Icon - Pressable */}
            <TouchableOpacity
                style={[
                    styles.leftIconContainer,
                    completed && { backgroundColor: '#fff', borderColor: Colors.Primary100 }
                ]}
                onPress={onToggleComplete}
                activeOpacity={0.7}
            >
                <View style={[
                    styles.tickCircle,
                    completed && { backgroundColor: '#fff', borderColor: Colors.Primary100 }
                ]}>
                    {completed && (
                        <Feather name="check" size={hp(1.5)} color={Colors.Primary100} />
                    )}
                </View>
            </TouchableOpacity>
            {/* Card Content */}
            <View style={{ flex: 1 }}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
                <View style={styles.datetimeRow}>
                    <Text style={styles.datetimeText}>
                        {getRelativeDateLabel(date)}
                    </Text>
                    <Text style={styles.datetimeText}>
                        {time ? formatTime(time) : ''}
                    </Text>
                </View>
            </View>
            {/* Flag */}
            <View style={[styles.priorityContainer, getPriorityStyle(priority)]}>
                <Feather name="flag" size={hp(2)} color="#fff" style={{ marginRight: hp(0.5) }} />
                <Text style={styles.priorityText}>{priority}</Text>
            </View>
        </View>
    );
};

export default CustomCard;

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.Primary100,
        borderRadius: 10,
        marginVertical: hp(2),
        marginHorizontal: wp(2.95),
        paddingVertical: hp(2),
        alignSelf: 'center',
        elevation: 1,
    },
    leftIconContainer: {
        marginRight: hp(2),
        marginLeft: hp(1.2),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: hp(1),
        borderWidth: 1,
        borderColor: Colors.Neutral10,
        backgroundColor: "transparent",
        width: hp(2.5),
        height: hp(2.5),
        borderRadius: "50%",
    },
    tickCircle: {
        width: hp(2.5),
        height: hp(2.5),
        borderRadius: "50%",
        backgroundColor: "transparent",
        borderWidth: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        color: Colors.Neutral10,
        fontSize: hp(2),
        fontWeight: '400',
        marginBottom: hp(0.7),
    },
    datetimeRow: {
        flexDirection: 'row',
    },
    datetimeText: {
        color: Colors.Neutral60,
        fontSize: hp(1.7),
        marginRight: hp(0.5),
    },
    priorityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: hp(1),
        paddingVertical: hp(0.5),
        borderRadius: hp(1),
        marginRight: hp(1.5),
    },
    priorityText: {
        color: '#fff',
        fontSize: hp(1.7),
        fontWeight: '600',
        textTransform: 'capitalize',
    },
    description: {
        color: Colors.Neutral10,
        fontSize: hp(1.8),
        marginBottom: hp(0.5),
        marginRight: wp(2),
    },
});