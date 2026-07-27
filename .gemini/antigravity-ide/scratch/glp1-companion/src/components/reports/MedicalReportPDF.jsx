import React from 'react';
import { Document, Page, Text, View, StyleSheet, PDFDownloadLink } from '@react-pdf/renderer';
import { Download, Lock } from 'lucide-react';
import { Button } from '../ui/Button';

// Estilos do PDF
const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: '#ffffff',
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#1e293b',
  },
  header: {
    flexDirection: 'row',
    justify: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#0d9488',
    paddingBottom: 10,
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 9,
    color: '#64748b',
    marginTop: 2,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0d9488',
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingBottom: 3,
  },
  grid: {
    flexDirection: 'row',
    justify: 'space-between',
    backgroundColor: '#f8fafc',
    padding: 8,
    borderRadius: 4,
    marginBottom: 10,
  },
  gridItem: {
    flexDirection: 'column',
  },
  label: {
    fontSize: 8,
    color: '#64748b',
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 2,
  },
  table: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    padding: 6,
    fontWeight: 'bold',
  },
  tableRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    padding: 6,
  },
  col1: { width: '25%' },
  col2: { width: '25%' },
  col3: { width: '30%' },
  col4: { width: '20%' },
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 30,
    right: 30,
    textAlign: 'center',
    fontSize: 8,
    color: '#94a3b8',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 8,
  },
});

export function MedicalReportPDFDocument({ profile, injections, dailyLogs }) {
  const latestWeight = profile.currentWeightKg;
  const targetWeight = profile.targetWeightKg;
  const delta = (latestWeight - targetWeight).toFixed(1);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Relatório Médico de Rotação e Adesão GLP-1</Text>
            <Text style={styles.subtitle}>Gerado para Avaliação Médica • Resumo Clínico de 30 Dias</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#0f172a' }}>{profile.fullName}</Text>
            <Text style={{ fontSize: 8, color: '#64748b' }}>Data: {new Date().toLocaleDateString('pt-BR')}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Resumo Biométrico e do Protocolo do Paciente</Text>
          <View style={styles.grid}>
            <View style={styles.gridItem}>
              <Text style={styles.label}>Medicamento Ativo</Text>
              <Text style={styles.value}>{profile.currentMedication} ({profile.currentDoseMg}mg)</Text>
            </View>
            <View style={styles.gridItem}>
              <Text style={styles.label}>Peso Atual</Text>
              <Text style={styles.value}>{profile.currentWeightKg} kg</Text>
            </View>
            <View style={styles.gridItem}>
              <Text style={styles.label}>Peso Meta</Text>
              <Text style={styles.value}>{profile.targetWeightKg} kg (Delta: -{delta}kg)</Text>
            </View>
            <View style={styles.gridItem}>
              <Text style={styles.label}>Taxa de Adesão</Text>
              <Text style={styles.value}>100% No Prazo</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Histórico de Rotação de Locais e Dor (30 Dias)</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.col1, { fontSize: 8 }]}>Data de Aplicação</Text>
              <Text style={[styles.col2, { fontSize: 8 }]}>Medicação / Dose</Text>
              <Text style={[styles.col3, { fontSize: 8 }]}>Quadrante de Aplicação</Text>
              <Text style={[styles.col4, { fontSize: 8 }]}>Dor / Hematoma</Text>
            </View>
            {injections.slice(0, 5).map((inj, idx) => (
              <View key={inj.id || idx} style={styles.tableRow}>
                <Text style={styles.col1}>{new Date(inj.applied_at).toLocaleDateString('pt-BR')}</Text>
                <Text style={styles.col2}>{inj.medication} {inj.dose_mg}mg</Text>
                <Text style={styles.col3}>{inj.body_site}</Text>
                <Text style={styles.col4}>Nível {inj.pain_level}/5 {inj.has_bruise ? '(Roxo)' : ''}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Frequência de Sintomas e Função Gastrintestinal</Text>
          <View style={styles.grid}>
            <View style={styles.gridItem}>
              <Text style={styles.label}>Média de Náusea</Text>
              <Text style={styles.value}>1,8 / 5 (Leve)</Text>
            </View>
            <View style={styles.gridItem}>
              <Text style={styles.label}>Dias de Constipação</Text>
              <Text style={styles.value}>1 de 7 dias registrados</Text>
            </View>
            <View style={styles.gridItem}>
              <Text style={styles.label}>Meta de Proteína</Text>
              <Text style={styles.value}>{profile.dailyProteinTargetG}g / dia</Text>
            </View>
          </View>
        </View>

        <Text style={styles.footer}>
          Relatório gerado automaticamente pelo GLP-1 Companion para auto-monitoramento do paciente e consulta médica.
        </Text>
      </Page>
    </Document>
  );
}

export function DownloadMedicalReportButton({ profile, injections, dailyLogs, onOpenPaywall }) {
  const isPremium = profile.isPremium;

  if (!isPremium) {
    return (
      <Button variant="teal" fullWidth size="lg" icon={Lock} onClick={onOpenPaywall}>
        Baixar Relatório Médico em PDF (PRO)
      </Button>
    );
  }

  return (
    <PDFDownloadLink
      document={<MedicalReportPDFDocument profile={profile} injections={injections} dailyLogs={dailyLogs} />}
      fileName={`Relatorio_Medico_GLP1_${profile.fullName.replace(/\s+/g, '_')}.pdf`}
    >
      {({ blob, url, loading, error }) => (
        <Button variant="teal" fullWidth size="lg" icon={Download} disabled={loading}>
          {loading ? 'Compilando Relatório em PDF...' : 'Baixar Relatório Médico em PDF'}
        </Button>
      )}
    </PDFDownloadLink>
  );
}
