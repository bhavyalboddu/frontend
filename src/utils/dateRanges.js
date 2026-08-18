import React from 'react';

export function getWeekStart() {
    const date = new Date()
    const offset = date.getDay();
    const  newDate = new Date();
    newDate.setDate(date.getDate()-offset);
    return newDate.toISOString().split('T')[0];
}

export function getMonthStart() {
    let newDate = new Date()
    newDate.setDate(0);
    return newDate.toISOString().split('T')[0];
}

export function getYearStart() {
    let newDate = new Date()
    newDate.setMonth(0);
    newDate.setDate(0);
    return newDate.toISOString().split('T')[0];
}

export function getTodaysDate() {
    let newDate = new Date()
    return newDate.toISOString().split('T')[0];
}