    import React, {useRef, useEffect} from 'react';
    import {View, Animated, StyleSheet, Text} from 'react-native';


    const SkeletonLoader: React.FC = () => {
    const anim = useRef(new Animated.Value(0)).current;
    useEffect(() => {
    Animated.loop(
    Animated.sequence([
    Animated.timing(anim, {toValue: 1, duration: 700, useNativeDriver: true}),
    Animated.timing(anim, {toValue: 0, duration: 700, useNativeDriver: true}),
    ])
    ).start();
    }, [anim]);


    const opacity = anim.interpolate({inputRange: [0, 1], outputRange: [0.4, 0.9]});


    return (
    <Animated.View style={[styles.container, {opacity}]}>
    <View style={styles.lineLarge} />
    <View style={styles.lineMedium} />
    <View style={styles.lineSmall} />
    </Animated.View>
    );
    };


    const styles = StyleSheet.create({
    container: {padding: 20},
    lineLarge: {height: 40, borderRadius: 8, backgroundColor: '#e6e9ef', marginBottom: 12},
    lineMedium: {height: 20, borderRadius: 8, backgroundColor: '#e6e9ef', marginBottom: 8},
    lineSmall: {height: 14, borderRadius: 8, backgroundColor: '#e6e9ef'},
    });


    export default SkeletonLoader;