
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, StyleSheet, Linking, Alert, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import * as ImagePicker from 'expo-image-picker';
import { WORDS, SENTENCES, LETTERS, NUMBERS, ANIMALS, TENSES, QUIZ } from './src/data/words';

const WHATSAPP = 'https://whatsapp.com/channel/0029VbBQZO6545un4xJJm72m';
const DEV = 'محمد سلطان الجمالي';
const PHONE = '771103941';

const STR = {
  ar: { app:'أسرار اللغة الإنجليزية', choose:'اختر لغة التطبيق', google:'المتابعة من خلال جوجل', phone:'المتابعة بالرقم', email:'المتابعة بالإيميل', name:'الاسم', phoneNum:'رقم الهاتف', login:'دخول', home:'الرئيسية', words:'الكلمات', sentences:'الجمل', quiz:'الاختبار', translate:'الترجمة', dev:'المطور', search:'ابحث...', speak:'نطق', camera:'بالكاميرا', gallery:'اختيار صورة / من المعرض', channel:'قناة الواتساب', letters:'الحروف', numbers:'الأعداد', tenses:'الأزمنة', animals:'الحيوانات', logout:'تسجيل خروج', welcome:'أهلاً بك' },
  en: { app:'Secrets of English', choose:'Choose app language', google:'Continue with Google', phone:'Continue with Phone', email:'Continue with Email', name:'Name', phoneNum:'Phone Number', login:'Login', home:'Home', words:'Words', sentences:'Sentences', quiz:'Quiz', translate:'Translation', dev:'Developer', search:'Search...', speak:'Speak', camera:'Camera', gallery:'Pick Image / Gallery', channel:'WhatsApp Channel', letters:'Letters', numbers:'Numbers', tenses:'Tenses', animals:'Animals', logout:'Logout', welcome:'Welcome' }
};

export default function App(){
  const [lang,setLang]=useState(null);
  const [user,setUser]=useState(null);
  const [screen,setScreen]=useState('home');
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [email,setEmail]=useState('');
  const [authMode,setAuthMode]=useState(null);
  const [query,setQuery]=useState('');
  const [translateText,setTranslateText]=useState('');
  const [translateResult,setTranslateResult]=useState('');
  const [image,setImage]=useState(null);
  const [quizIdx,setQuizIdx]=useState(0);
  const [score,setScore]=useState(0);

  useEffect(()=>{ (async()=>{ const s=await AsyncStorage.getItem('soe_user'); if(s) setUser(JSON.parse(s)); const l=await AsyncStorage.getItem('soe_lang'); if(l) setLang(l); })(); },[]);

  const speak=(text, isAr=false)=> Speech.speak(text,{language: isAr?'ar-SA':'en-US', rate:0.9});
  const saveUser=async(u)=>{ setUser(u); await AsyncStorage.setItem('soe_user', JSON.stringify(u)); };
  const loginPhone=async()=>{ if(!name.trim()||!phone.trim()) return Alert.alert('تنبيه','ادخل الاسم والرقم'); await saveUser({name,phone,method:'phone'}); };
  const loginEmail=async()=>{ if(!name.trim()||!email.trim()) return Alert.alert('تنبيه','ادخل الاسم والإيميل'); await saveUser({name,email,method:'email'}); };
  const loginGoogle=()=> Alert.alert('Google','اختر حسابك للمتابعة (في نسخة Expo الحية يتطلب إعداد Google OAuth الخارجي)',[{text:'حساب تجريبي 1',onPress:()=>saveUser({name:'مستخدم جوجل',email:'user@gmail.com',method:'google'})},{text:'إلغاء'}]);

  if(!lang) return (
    <View style={styles.bg}><Text style={styles.watermark}>أسرار اللغة الإنجليزية • Secrets of English 📚 ABC</Text>
      <Text style={styles.title}>أسرار اللغة الإنجليزية{'\n'}Secrets of English</Text>
      <TouchableOpacity style={styles.bigBtn} onPress={async()=>{setLang('ar'); await AsyncStorage.setItem('soe_lang','ar');}}><Text style={styles.bigBtnTxt}>العربية 🇸🇦</Text></TouchableOpacity>
      <TouchableOpacity style={styles.bigBtn} onPress={async()=>{setLang('en'); await AsyncStorage.setItem('soe_lang','en');}}><Text style={styles.bigBtnTxt}>English 🇬🇧</Text></TouchableOpacity>
      <TouchableOpacity onPress={()=>Linking.openURL(WHATSAPP)}><Text style={styles.link}>📲 قناة الواتساب | WhatsApp Channel</Text></TouchableOpacity>
    </View>);

  const t = STR[lang]; const isAr = lang==='ar';
  if(!user) return (
    <View style={styles.bg}><Text style={styles.watermark}>أسرار اللغة الإنجليزية • Secrets of English 📚</Text>
      <Text style={styles.title}>{t.app}</Text>
      {!authMode && <>
        <TouchableOpacity style={styles.btn} onPress={loginGoogle}><Text style={styles.btnTxt}>G  {t.google}</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>setAuthMode('phone')}><Text style={styles.btnTxt}>📞  {t.phone}</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>setAuthMode('email')}><Text style={styles.btnTxt}>✉️  {t.email}</Text></TouchableOpacity>
        <Text style={styles.note}>{isAr?'الدخول بالرقم بدون كود تحقق - الاسم والرقم فقط':'Phone login without OTP - Name + Number only'}</Text>
      </>}
      {authMode==='phone' && <><TextInput style={styles.input} placeholder={t.name} value={name} onChangeText={setName}/><TextInput style={styles.input} placeholder={t.phoneNum} keyboardType="phone-pad" value={phone} onChangeText={setPhone}/><TouchableOpacity style={styles.btn} onPress={loginPhone}><Text style={styles.btnTxt}>{t.login}</Text></TouchableOpacity><TouchableOpacity onPress={()=>setAuthMode(null)}><Text style={styles.link}>← {isAr?'رجوع':'Back'}</Text></TouchableOpacity></>}
      {authMode==='email' && <><TextInput style={styles.input} placeholder={t.name} value={name} onChangeText={setName}/><TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail}/><TouchableOpacity style={styles.btn} onPress={loginEmail}><Text style={styles.btnTxt}>{t.login}</Text></TouchableOpacity><TouchableOpacity onPress={()=>setAuthMode(null)}><Text style={styles.link}>← {isAr?'رجوع':'Back'}</Text></TouchableOpacity></>}
    </View>);

  const filteredWords = WORDS.filter(w=> w.en.toLowerCase().includes(query.toLowerCase()) || w.ar.includes(query));
  const filteredSent = SENTENCES.filter(s=> s.en.toLowerCase().includes(query.toLowerCase()) || s.ar.includes(query));
  const doTranslate=()=>{ const found = [...WORDS,...SENTENCES].find(x=> x.en.toLowerCase()===translateText.trim().toLowerCase() || x.ar===translateText.trim()); setTranslateResult(found ? (found.ar===translateText.trim()? found.en : found.ar) : (isAr?'لم توجد ترجمة دقيقة في القاموس - جرّب كلمة من القائمة':'No exact match in dictionary - try a word from the list')); };
  const pickImage=async(fromCamera)=>{ const res = fromCamera ? await ImagePicker.launchCameraAsync({quality:0.7}) : await ImagePicker.launchImageLibraryAsync({quality:0.7}); if(!res.canceled) setImage(res.assets[0].uri); };

  return (
    <View style={styles.container}>
      <View style={styles.header}><Text style={styles.headerTxt}>{t.welcome} {user.name} 👋</Text><TouchableOpacity onPress={()=>Linking.openURL(WHATSAPP)} style={styles.wa}><Text style={{color:'#fff',fontWeight:'bold'}}>📲 {t.channel}</Text></TouchableOpacity></View>
      <TextInput style={styles.search} placeholder={t.search} value={query} onChangeText={setQuery}/>
      <ScrollView style={{flex:1,padding:12}}>
        {screen==='home' && <><Text style={styles.h2}>{t.app} • {WORDS.length+SENTENCES.length} {isAr?'كلمة وجملة':'words & sentences'}</Text>
          {[['letters',t.letters],['numbers',t.numbers],['tenses',t.tenses],['animals',t.animals],['words',t.words],['sentences',t.sentences],['quiz',t.quiz],['translate',t.translate],['dev',t.dev]].map(([k,label])=>(
            <TouchableOpacity key={k} style={styles.card} onPress={()=>setScreen(k)}><Text style={styles.cardTxt}>{label} →</Text></TouchableOpacity>))}
          <TouchableOpacity style={[styles.btn,{backgroundColor:'#c00'}]} onPress={async()=>{await AsyncStorage.removeItem('soe_user'); setUser(null);}}><Text style={styles.btnTxt}>{t.logout}</Text></TouchableOpacity></>}
        {screen==='letters' && LETTERS.map((l,i)=>(<TouchableOpacity key={i} style={styles.card} onPress={()=>speak(l.en)}><Text style={styles.cardTxt}>{l.en} - {l.ar} • {l.word}</Text></TouchableOpacity>))}
        {screen==='numbers' && NUMBERS.map((n,i)=>(<TouchableOpacity key={i} style={styles.card} onPress={()=>speak(n.en)}><Text style={styles.cardTxt}>{n.en} - {n.ar} ({n.num})</Text></TouchableOpacity>))}
        {screen==='tenses' && TENSES.map((x,i)=>(<View key={i} style={styles.card}><Text style={styles.cardTxt}>{x.name} - {x.ar}</Text><Text>{x.rule}</Text>{x.examples.map((e,j)=>(<TouchableOpacity key={j} onPress={()=>speak(e.en)}><Text>🔊 {e.en} = {e.ar}</Text></TouchableOpacity>))}</View>))}
        {screen==='animals' && ANIMALS.map((a,i)=>(<TouchableOpacity key={i} style={styles.card} onPress={()=>speak(a.en)}><Text style={styles.cardTxt}>{a.emoji} {a.en} - {a.ar}</Text></TouchableOpacity>))}
        {screen==='words' && filteredWords.map((w,i)=>(<TouchableOpacity key={i} style={styles.card} onPress={()=>speak(w.en)}><Text style={styles.cardTxt}>{w.en} = {w.ar}</Text><Text>🔊 {t.speak} • {w.cat}</Text></TouchableOpacity>))}
        {screen==='sentences' && filteredSent.map((s,i)=>(<TouchableOpacity key={i} style={styles.card} onPress={()=>speak(s.en)}><Text style={styles.cardTxt}>{s.en}</Text><Text>{s.ar}</Text></TouchableOpacity>))}
        {screen==='quiz' && <View style={styles.card}><Text style={styles.cardTxt}>{isAr?'السؤال':'Question'} {quizIdx+1}/{QUIZ.length} • {isAr?'النقاط':'Score'}: {score}</Text><Text style={{fontSize:18,marginVertical:10}}>{QUIZ[quizIdx].q}</Text>{QUIZ[quizIdx].options.map((o,j)=>(<TouchableOpacity key={j} style={styles.btn} onPress={()=>{ if(o===QUIZ[quizIdx].a) setScore(score+1); setQuizIdx((quizIdx+1)%QUIZ.length); }}><Text style={styles.btnTxt}>{o}</Text></TouchableOpacity>))}</View>}
        {screen==='translate' && <View><TextInput style={styles.input} placeholder={isAr?'اكتب كلمة أو جملة':'Type a word or sentence'} value={translateText} onChangeText={setTranslateText} multiline/><TouchableOpacity style={styles.btn} onPress={doTranslate}><Text style={styles.btnTxt}>{t.translate}</Text></TouchableOpacity>{translateResult? <TouchableOpacity style={styles.card} onPress={()=>speak(translateResult)}><Text style={styles.cardTxt}>{translateResult}</Text><Text>🔊 {t.speak}</Text></TouchableOpacity>:null}<TouchableOpacity style={styles.btn} onPress={()=>pickImage(true)}><Text style={styles.btnTxt}>📷 {t.camera}</Text></TouchableOpacity><TouchableOpacity style={styles.btn} onPress={()=>pickImage(false)}><Text style={styles.btnTxt}>🖼️ {t.gallery}</Text></TouchableOpacity>{image && <Image source={{uri:image}} style={{width:'100%',height:200,borderRadius:12,marginTop:10}}/>}<Text style={styles.note}>{isAr?'بعد اختيار الصورة، اكتب النص المستخرج في مربع الترجمة للترجمة الدقيقة (OCR الكامل يحتاج إضافة native في بناء Expo).':'After picking an image, type the extracted text in the box for accurate translation (full OCR needs a native plugin in Expo build).'}</Text></View>}
        {screen==='dev' && <View style={styles.card}><Text style={styles.cardTxt}>{DEV}</Text><Text>📞 {PHONE}</Text><TouchableOpacity style={styles.btn} onPress={()=>Linking.openURL('tel:'+PHONE)}><Text style={styles.btnTxt}>{isAr?'اتصال':'Call'}</Text></TouchableOpacity><TouchableOpacity style={styles.btn} onPress={()=>Linking.openURL(WHATSAPP)}><Text style={styles.btnTxt}>📲 {t.channel}</Text></TouchableOpacity><Text>{isAr?'تطبيق تعليم اللغة الإنجليزية - نسخة 1.0.0':'English learning app - v1.0.0'}</Text></View>}
      </ScrollView>
      <View style={styles.nav}>{[['home',t.home],['words',t.words],['sentences',t.sentences],['quiz',t.quiz],['translate',t.translate]].map(([k,l])=>(<TouchableOpacity key={k} onPress={()=>setScreen(k)}><Text style={{fontWeight: screen===k?'bold':'normal', color: screen===k?'#4f46e5':'#333'}}>{l}</Text></TouchableOpacity>))}</View>
    </View>);
}
const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:'#f1f5f9',paddingTop:40}, bg:{flex:1,justifyContent:'center',padding:20,backgroundColor:'#1e1b4b'}, watermark:{color:'rgba(255,255,255,0.18)',textAlign:'center',marginBottom:20,fontSize:13}, title:{color:'#fff',fontSize:28,fontWeight:'bold',textAlign:'center',marginBottom:24}, bigBtn:{backgroundColor:'#f59e0b',padding:16,borderRadius:14,marginBottom:12}, bigBtnTxt:{textAlign:'center',fontSize:20,fontWeight:'bold'}, btn:{backgroundColor:'#4f46e5',padding:14,borderRadius:12,marginBottom:10}, btnTxt:{color:'#fff',textAlign:'center',fontWeight:'bold'}, input:{backgroundColor:'#fff',padding:14,borderRadius:12,marginBottom:10}, link:{color:'#fbbf24',textAlign:'center',marginTop:10}, note:{color:'#ddd',textAlign:'center',marginTop:10,fontSize:12}, header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',padding:12,backgroundColor:'#fff'}, headerTxt:{fontWeight:'bold',fontSize:16}, wa:{backgroundColor:'#25D366',padding:8,borderRadius:10}, search:{backgroundColor:'#fff',margin:12,padding:12,borderRadius:12}, h2:{fontSize:18,fontWeight:'bold',marginBottom:10}, card:{backgroundColor:'#fff',padding:14,borderRadius:12,marginBottom:10}, cardTxt:{fontSize:16,fontWeight:'bold'}, nav:{flexDirection:'row',justifyContent:'space-around',padding:14,backgroundColor:'#fff',borderTopWidth:1,borderTopColor:'#e2e8f0'}
});
