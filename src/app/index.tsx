import { router } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { GoogleIcon } from '../components/googleIcon';
import { Message, Msg } from '../components/message';
import { PasswordInput } from '../components/passwordInput';
import { auth } from '../lib/firebase';

const authErrorMessage = (code: string) => {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password.';
    case 'auth/invalid-email':
      return 'Invalid email format.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection.';
    default:
      return 'Login failed. Please try again.';
  }
};

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState<Msg>(null);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() =>{
    // Firebase membaca token yang tersimpan, lalu memanggil fungsi ini sekali
    auth.authStateReady().then(() => {
        if (auth.currentUser) {
          router.replace('/home');
        } else {
          setChecking(false);
        }
      });
    }, []);

  const handleLogin = async () => {
    const mail = email.trim();

    if (mail === '' || password === '') {
      setMsg({ text: 'Email and password are required.', ok: false });
      return;
    }
    if (!mail.includes('@')) {
      setMsg({ text: 'Invalid email format.', ok: false });
      return;
    }
    if (password.length < 6 || password.length > 12) {
      setMsg({ text: 'Password must be 6-12 characters.', ok: false });
      return;
    }

    setLoading(true);
    setMsg(null);
    try {
      await signInWithEmailAndPassword(auth, mail, password);
      router.replace('/home');
    } catch (e: any) {
      setMsg({ text: authErrorMessage(e.code), ok: false });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/home');
    }, 400);
  };

  if (checking) return null;
  
  return (
    <View style={s.screen}>
      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.card}>
          <Image source={require('../../assets/images/logo-jeje.png')} style={s.logo} resizeMode="contain" />

          <Text style={s.appName}>LesKita</Text>

          <View style={s.tabRow}>
            <View style={[s.tab, s.tabActive]}>
              <Text style={s.tabTextActive}>Login</Text>
            </View>
            <TouchableOpacity style={s.tab} onPress={() => router.push('/register')}>
              <Text style={s.tabText}>Register</Text>
            </TouchableOpacity>
          </View>

          <Message msg={msg} />

          <Text style={s.label}>Email</Text>
          <TextInput
            style={s.input}
            placeholder="name@email.com"
            placeholderTextColor="#9AA5A3"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Text style={s.label}>Password</Text>
          <PasswordInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            maxLength={12}
          />

          <TouchableOpacity onPress={() => router.push('/forgot-password')}>
            <Text style={s.forgotLink}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[s.button, loading && { opacity: 0.6 }]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={s.buttonText}>{loading ? 'Please wait...' : 'Login'}</Text>
          </TouchableOpacity>

          <View style={s.dividerRow}>
            <View style={s.dividerLine} />
            <Text style={s.dividerText}>OR</Text>
            <View style={s.dividerLine} />
          </View>

          <TouchableOpacity
            style={[s.googleButton, loading && { opacity: 0.6 }]}
            onPress={handleGoogleLogin}
            disabled={loading}
          >
            <GoogleIcon size={20} />
            <Text style={s.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F3F6F6' },
  scroll: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: {
    width: '100%', maxWidth: 420, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  logo: { alignSelf: 'center', width: 72, height: 72, marginBottom: 12 },
  appName: { textAlign: 'center', fontSize: 22, fontWeight: '700', color: '#1A2B2A', marginBottom: 20 },
  tabRow: { flexDirection: 'row', backgroundColor: '#F0F3F3', borderRadius: 12, padding: 4, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center' },
  tabActive: {
    backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 }, elevation: 1,
  },
  tabText: { color: '#6B7280', fontWeight: '600' },
  tabTextActive: { color: '#1A2B2A', fontWeight: '700' },
  label: { fontSize: 13, fontWeight: '600', color: '#1A2B2A', marginBottom: 6, marginTop: 12 },
  input: {
    borderWidth: 1, borderColor: '#E2E8EE', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 15, color: '#1A2B2A', backgroundColor: '#FAFBFC',
  },
  forgotLink: { textAlign: 'right', color: '#1F6F5C', fontSize: 13, fontWeight: '600', marginTop: 10, marginBottom: 18 },
  button: { backgroundColor: '#1F6F5C', borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 18 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E2E8EE' },
  dividerText: { marginHorizontal: 10, color: '#9AA5A3', fontSize: 12, fontWeight: '600' },
  googleButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1,
    borderColor: '#E2E8EE', borderRadius: 10, paddingVertical: 13, backgroundColor: '#FFFFFF',
  },
  googleButtonText: { marginLeft: 10, color: '#1A2B2A', fontSize: 14, fontWeight: '600' },
});