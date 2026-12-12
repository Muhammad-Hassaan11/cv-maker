import { useState, type ReactNode } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/use-theme';
import { fonts, layout, textScale } from '@/theme/tokens';
import { Icon } from './icon';

export function Txt({ children, variant='body', style, ...props }: React.ComponentProps<typeof Text> & { variant?: 'body'|'muted'|'small'|'label'|'section' }) {
  const { colors } = useTheme();
  const heading = variant === 'section';
  // Headings use Plus Jakarta Sans, which has deep descenders.
  const sizes = { body:16, muted:15, small:12, label:16, section:21 };
  const size = sizes[variant] * textScale;
  // Sizes a screen sets itself are scaled too.
  const own = StyleSheet.flatten(style) ?? {};
  const fontSize = own.fontSize ? own.fontSize * textScale : size;
  const ownLine = own.lineHeight ? own.lineHeight * textScale : undefined;
  // A heading's line height never drops below what its descenders need, even if a screen sets less.
  const lineHeight = heading ? Math.max(ownLine ?? fontSize * 1.28, fontSize * 1.25) : ownLine ?? (own.fontSize ? undefined : size * 1.45);
  return <Text {...props} style={[{ color: variant === 'muted' || variant === 'small' ? colors.secondary : colors.ink, fontFamily: heading ? fonts.display : variant === 'label' ? fonts.semibold : fonts.regular, fontSize:size, lineHeight: heading ? size*1.28 : size*1.45, flexShrink:1 }, style, { fontSize, ...(lineHeight ? { lineHeight } : null) }]}>{children}</Text>;
}

export function Touch({ children, onPress, label, hint, style, disabled, selected, expanded, testID }: {children:ReactNode; onPress?:()=>void; label:string; hint?:string; style?:StyleProp<ViewStyle>; disabled?:boolean; selected?:boolean; expanded?:boolean; testID?:string}) {
  const { colors }=useTheme(); const [focus,setFocus]=useState(false);
  return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint} accessibilityState={{disabled:!!disabled, selected, expanded}} aria-selected={selected} aria-expanded={expanded} aria-disabled={!!disabled} disabled={disabled} onPress={onPress} onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)} style={({pressed})=>[{minHeight:44,minWidth:44,borderRadius:12,justifyContent:'center',borderWidth:2,borderColor:focus?colors.focus:'transparent',opacity:pressed?.72:1},style]}>{children}</Pressable>;
}

export function Button({title,onPress,secondary=false,danger=false,busy=false,disabled=false,icon}: {title:string;onPress:()=>void;secondary?:boolean;danger?:boolean;busy?:boolean;disabled?:boolean;icon?:ReactNode}) {
  const { colors }=useTheme();
  return <Touch label={title} onPress={onPress} disabled={disabled||busy} style={{minHeight:50,backgroundColor:danger?colors.danger:secondary?colors.surface:colors.accent,borderColor:secondary?colors.border:'transparent',borderWidth:1,opacity:disabled?.55:1,paddingHorizontal:16,paddingVertical:12}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:11}}>{busy?<ActivityIndicator color={secondary?colors.ink:colors.onAccent}/>:icon}<Txt variant="label" style={{color:danger?'#FFFFFF':secondary?colors.ink:colors.onAccent,textAlign:'center'}}>{title}</Txt></View>
  </Touch>;
}

export function Card({children,style}: {children:ReactNode;style?:StyleProp<ViewStyle>}) {
  const {colors}=useTheme();
  return <View style={[{borderColor:colors.border,borderWidth:1,borderRadius:layout.radius,backgroundColor:colors.surface,overflow:'hidden'},style]}>{children}</View>;
}

export function Screen({children,footer}: {children:ReactNode;footer?:ReactNode}) {
  const {colors}=useTheme();const insets=useSafeAreaInsets();
  return <View style={{flex:1,backgroundColor:colors.background,overflow:'hidden'}}>
    <View style={{flex:1,width:'100%',maxWidth:layout.maxWidth,alignSelf:'center',paddingTop:insets.top}}>
      <KeyboardAvoidingView style={{flex:1}} behavior="padding">
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingHorizontal:layout.inset,paddingTop:18,paddingBottom:Math.max(28,insets.bottom+16),flexGrow:1}} showsVerticalScrollIndicator={false}>{children}</ScrollView>
        {footer&&<View style={{paddingHorizontal:layout.inset,paddingTop:10,paddingBottom:Math.max(insets.bottom,16),backgroundColor:colors.background}}>{footer}</View>}
      </KeyboardAvoidingView>
    </View>
  </View>;
}

export function Notice({children,error=false}: {children:ReactNode;error?:boolean}) {
  const {colors}=useTheme();
  return <View style={{padding:13,borderRadius:12,backgroundColor:error?colors.dangerSurface:colors.mint,flexDirection:'row',gap:10,alignItems:'flex-start'}}><Icon name={error?'bell':'shield'} size={19} color={error?colors.danger:colors.success}/><Txt accessibilityRole={error?'alert':undefined} style={{flex:1,fontSize:13,color:error?colors.danger:colors.ink}}>{children}</Txt></View>;
}

export function Dialog({visible,title,children,onClose,actions}: {visible:boolean;title:string;children:ReactNode;onClose:()=>void;actions:ReactNode}) {
  const {colors}=useTheme();
  return <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}><View style={{flex:1,backgroundColor:'#06152188',justifyContent:'center',padding:22}}><View accessibilityViewIsModal style={{width:'100%',maxWidth:420,alignSelf:'center',maxHeight:'90%',borderRadius:20,backgroundColor:colors.surface}}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:22,gap:16}}><Txt variant="section" accessibilityRole="header">{title}</Txt><Txt variant="muted">{children}</Txt>{actions}</ScrollView></View></View></Modal>;
}
