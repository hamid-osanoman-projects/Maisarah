'use client';

import { Document, Page, Text, View, StyleSheet, Font, Image } from '@react-pdf/renderer';

// Register a professional font if needed, but standard Helvetica works well for clean reports
Font.register({
    family: 'Amiri',
    src: 'https://fonts.gstatic.com/s/amiri/v26/J7afp9dbc6ub6_XvdS4.ttf' // Basic Arabic support for labels
});

const styles = StyleSheet.create({
    page: {
        padding: 50,
        backgroundColor: '#FFFFFF',
        fontFamily: 'Helvetica',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderBottomWidth: 2,
        borderBottomColor: '#84122c',
        paddingBottom: 20,
        marginBottom: 30,
    },
    brand: {
        fontSize: 24,
        color: '#84122c',
        fontWeight: 'bold',
    },
    titleContainer: {
        marginVertical: 20,
        textAlign: 'center',
    },
    mainTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        color: '#1a1a1a',
    },
    subtitle: {
        fontSize: 12,
        color: '#666',
        marginTop: 5,
    },
    section: {
        marginVertical: 15,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    label: {
        width: 150,
        fontSize: 10,
        fontWeight: 'bold',
        color: '#84122c',
        textTransform: 'uppercase',
    },
    value: {
        flex: 1,
        fontSize: 12,
        color: '#333',
    },
    table: {
        marginTop: 20,
        borderWidth: 1,
        borderColor: '#eee',
    },
    tableHeader: {
        backgroundColor: '#f9f9f9',
        flexDirection: 'row',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    tableRow: {
        flexDirection: 'row',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 50,
        right: 50,
        textAlign: 'center',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 10,
        fontSize: 8,
        color: '#999',
    }
});

interface ReportProps {
    clientName: string;
    projectName: string;
    reportType: string;
    date: string;
    summary: string;
}

export const FinancialReportPdf = ({ clientName, projectName, reportType, date, summary }: ReportProps) => (
    <Document>
        <Page size="A4" style={styles.page}>
            {/* Brand Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.brand}>MAISARAH</Text>
                    <Text style={{ fontSize: 8, color: '#666' }}>AUDITING & FINANCIAL CONSULTANCY</Text>
                </View>
                <View style={{ textAlign: 'right' }}>
                    <Text style={{ fontSize: 10 }}>Muscat, Sultanate of Oman</Text>
                    <Text style={{ fontSize: 10 }}>License No: TAX-OM-2026</Text>
                </View>
            </View>

            {/* Document Title */}
            <View style={styles.titleContainer}>
                <Text style={styles.mainTitle}>{reportType}</Text>
                <Text style={styles.subtitle}>Official Financial Documentation</Text>
            </View>

            {/* Client Snapshot */}
            <View style={styles.section}>
                <View style={styles.row}>
                    <Text style={styles.label}>Client Name:</Text>
                    <Text style={styles.value}>{clientName}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Project Title:</Text>
                    <Text style={styles.value}>{projectName}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Reference Date:</Text>
                    <Text style={styles.value}>{date}</Text>
                </View>
            </View>

            <View style={{ height: 2, backgroundColor: '#eee', marginVertical: 20 }} />

            {/* Executive Summary */}
            <View style={styles.section}>
                <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 10 }}>Executive Summary</Text>
                <Text style={{ fontSize: 11, lineHeight: 1.6, color: '#444' }}>
                    {summary || "This document confirms the status of the ongoing financial engagement. Our audit methodology follows the International Standards on Auditing (ISA) as applicable in the Sultanate of Oman."}
                </Text>
            </View>

            {/* Seal/Signature Placeholder */}
            <View style={{ marginTop: 50, flexDirection: 'row', justifyContent: 'flex-end' }}>
                <View style={{ textAlign: 'center', width: 200 }}>
                    <View style={{ borderBottomWidth: 1, borderBottomColor: '#333', marginBottom: 5 }} />
                    <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Authorized Signatory</Text>
                    <Text style={{ fontSize: 8, color: '#666' }}>Maisarah Auditing Seal</Text>
                </View>
            </View>

            <Text style={styles.footer}>
                © 2026 Maisarah Auditing & Financial Consultancy. This is a secure digital document.
                Verification ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
            </Text>
        </Page>
    </Document>
);
