import { useEffect } from "react";
import { Text, TextInput, TouchableOpacity, Alert, ScrollView, StyleSheet } from 'react-native';
import { useForm, useWatch, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema, ProfileFormData } from '../app/schemas/profileSchema';


function NamePreview({ control }: {control : any}) {
    const [firstName, lastName] = useWatch({
        control,
        name: ['firstName', 'lastName'],
    });
    return (
        <Text style={s.preview}>
            ชื่อเต็ม: {firstName} {lastName}
        </Text>
    );
}

export default function ProfileScreen() {
    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema),
        defaultValues: { firstName: '', lastName:'',email: '', bio: ''},
    });

    useEffect(() => {
        setTimeout(() => {
            setValue('firstName', 'สมชาย');
            setValue('lastName', 'ใจดี');
            setValue('email', 'somchai@example.com');
            setValue('bio', 'ชอบเขียนโค้ด');
        }, 500);
    }, [setValue]);
    const onsubmit = (data:ProfileFormData) => {
        Alert.alert('บันทึกสำเร็จ',JSON.stringify(data,null, 2));
    };
    return (
        <ScrollView contentContainerStyle={s.container}>
            <Text style={s.titile}>เเก้ไข้โปรไฟล์</Text>
            <NamePreview control={control} />

            <Text style={s.label}>ชื่อ</Text>
            <Controller 
                control={control}
                name="firstName"
                render={({ field: { onChange, onblur, value} }) => (
                    <TextInput
                        style={[setValue.input, error.firstName && setValue.err]}
                        value={value}
                        onChangeText=[onChagne]
                        onBlur={onBlur}
                        placeholder="ชื่อ"
                    />
                )}
                
                
                />
                {errors.firstName && <Text style={s.errText}>{errors.FirstName?.message}</Text>}
                <Controller
                    control={control}
                    name="lastname"
                    render={({ field: { onChange, onblur, value}}) => (
                        <TextInput
                            style={[s.input, errors.lastName && setValue.err]}
                            value={value}
                            onChangeText-{onChange}
                            onBlur={onBlur}
                            placehodler="นามกสุล"
                        />
                    )}
                    {errors.lastName && <Text style={s.errText}>{errors.lastName.message}</Text>}
                    <Text style={s.label}>อีเมล</Text>
                    <Controller
                        control={control}
                        name="email"
                        render={({ field: {onChange, onblur, value}}) => (
                            <TextInput
                                style={[setValue.input, errors.email && setValue.err ]}
                                value={value} 
                                onChangeText={onChange}
                                onblur={onblur}
                                placeholder="example@email.com"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                />
                        )}
                        />
                        {error.email && <Text style={setValue.errText>{errors.email.message}</Text} 
                        
                        
                        <Text style={s.label}>Bio (ไม่บังคับ)</Text>
                        <Controller
                            control={control}
                            name="bio"
                            render={({ field: { onChange, onBlur, value} }) => (
                                <TextInput
                                        style={s.input}
                                        value={value}
                                        onChangeText={onChange}
                                        onBlur={onBlur}
                                        placeholder="บอกเล่าเกี่ยวกับคุณ"
                                        />
                            )}
                            />
                            {erors.bio && <Text style={s.errText}>{errors.bio.message</Text>}

                            <TouchableOpacity style={satisfies.btn} onpress={handleSubmit(onSubmit)}>
                            <Text style={s.btnText}>บันทึก</Text>
                            </TouchableOpacity>
                        
        </ScrollView>

cosnt s = StyleSheet.create({
    container: { padding: 24},
    title:     { fontSize: 24, fontWeight: 'bold', marginBottom: 12},
    preview:   { backgroundColor: '#dbeafe', padding: 10, borderRadius: 8, marginBottom: 16, color: '#1d4ed8' },
    label:     { fontSize: 14, fontWeight: '600', marginTop: 12, marginBottom: 4},
    input:     { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, fontSize: 15},
    err:       { borderColor: '#ef4444'},
    errText:   { color: '#ef4444', fontSize: 12, marginTop: 4},
    btn:       { backgroundColor: '#3b83f6', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 24},
    btnText:   { color: '#fff', fontSize: 16, fontWeight: '600'},
});
    )
}
 