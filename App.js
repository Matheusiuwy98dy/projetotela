import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('login');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
      >

        {/* LOGIN */}
        {screen === 'login' && (
          <>
            <Text style={styles.title}>Login</Text>

            <Text style={styles.label}>Usuário</Text>
            <TextInput style={styles.input} placeholder="Digite seu usuário" />

            <Text style={styles.label}>Senha</Text>
            <TextInput style={styles.input} placeholder="Digite sua senha" secureTextEntry />

            <TouchableOpacity
              style={styles.mainButton}
              onPress={() => setScreen('lista')}
            >
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setScreen('cadastroUsuario')}
            >
              <Text style={styles.buttonText}>Cadastre-se</Text>
            </TouchableOpacity>
          </>
        )}

        {/* LISTA */}
        {screen === 'lista' && (
          <>
            <Text style={styles.title}>Lista de Contatos</Text>

            <Text style={styles.contact}>Marcos Andrade - 81 988553424</Text>
            <Text style={styles.contact}>Patrícia Tavares - 81 998765332</Text>
            <Text style={styles.contact}>Rodrigo Antunes - 81 987765525</Text>

            <TouchableOpacity
              style={styles.mainButton}
              onPress={() => setScreen('cadastroContato')}
            >
              <Text style={styles.buttonText}>+ Novo Contato</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setScreen('login')}
            >
              <Text style={styles.buttonText}>Sair</Text>
            </TouchableOpacity>
          </>
        )}

        {/* CADASTRO USUÁRIO */}
        {screen === 'cadastroUsuario' && (
          <>
            <Text style={styles.title}>Cadastro de Usuário</Text>

            <Text style={styles.label}>Nome</Text>
            <TextInput style={styles.input} />

            <Text style={styles.label}>CPF</Text>
            <TextInput style={styles.input} />

            <Text style={styles.label}>Email</Text>
            <TextInput style={styles.input} />

            <Text style={styles.label}>Senha</Text>
            <TextInput style={styles.input} secureTextEntry />

            <TouchableOpacity style={styles.mainButton}>
              <Text style={styles.buttonText}>Salvar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setScreen('login')}
            >
              <Text style={styles.buttonText}>Voltar</Text>
            </TouchableOpacity>
          </>
        )}

        {/* CADASTRO CONTATO */}
        {screen === 'cadastroContato' && (
          <>
            <Text style={styles.title}>Cadastro de Contato</Text>

            <Text style={styles.label}>Nome</Text>
            <TextInput style={styles.input} />

            <Text style={styles.label}>Email</Text>
            <TextInput style={styles.input} />

            <Text style={styles.label}>Telefone</Text>
            <TextInput style={styles.input} />

            <TouchableOpacity
              style={styles.mainButton}
              onPress={() => setScreen('lista')}
            >
              <Text style={styles.buttonText}>Salvar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setScreen('lista')}
            >
              <Text style={styles.buttonText}>Voltar</Text>
            </TouchableOpacity>
          </>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  screen: {
    flex: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 20,
  },

  label: {
    fontSize: 18,
    marginTop: 15,
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 55,
    fontSize: 16,
  },

  mainButton: {
    backgroundColor: '#0050fd',
    borderRadius: 10,
    padding: 18,
    marginTop: 30,
    alignItems: 'center',
  },

  secondaryButton: {
    backgroundColor: '#ff2a1a',
    borderRadius: 10,
    padding: 18,
    marginTop: 15,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  contact: {
    fontSize: 16,
    padding: 15,
    backgroundColor: '#eee',
    borderRadius: 10,
    marginTop: 10,
  },
});