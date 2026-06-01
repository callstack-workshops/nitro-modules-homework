import { useFormik } from 'formik';
import React from 'react';
import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import * as Yup from 'yup';

import CustomButton from '../../specs/CustomButtonNativeComponent';
import { colors } from '../colors';
import { useNewLottery } from '../hooks/useNewLottery';
import { useNotifications } from '../hooks/useNotifications';

const lotterySchema = Yup.object({
  name: Yup.string().min(4).required(),
  prize: Yup.string().min(4).required(),
});

type Props = {
  onSubmit: () => void;
  onNavigateBack: () => void;
};

export const LotteryForm = ({ onSubmit, onNavigateBack }: Props) => {
  const { mutate, error, isPending } = useNewLottery();
  const { showNotification } = useNotifications();

  const handleClose = () => {
    formik.resetForm();
    onNavigateBack();
  };

  const formik = useFormik({
    validationSchema: lotterySchema,
    validateOnChange: true,
    validateOnMount: true,
    initialValues: {
      name: '',
      prize: '',
    },
    onSubmit: (values) => {
      mutate({ name: values.name, prize: values.prize });
      showNotification(
        'Lottery Created',
        'Your new lottery has been added successfully!'
      );
      onSubmit();
      handleClose();
    },
  });

  const nameError = formik.errors.name && formik.touched.name;
  const prizeError = formik.errors.prize && formik.touched.prize;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add new lottery</Text>
      <TextInput
        accessibilityLabel="Text input field"
        style={styles.input}
        placeholder="Lottery Name"
        value={formik.values.name}
        onChangeText={formik.handleChange('name')}
        onBlur={formik.handleBlur('name')}
      />
      {nameError && <Text style={styles.error}>{formik.errors.name}</Text>}
      <TextInput
        accessibilityLabel="Text input field"
        style={styles.input}
        placeholder="Lottery Prize"
        value={formik.values.prize}
        onChangeText={formik.handleChange('prize')}
        onBlur={formik.handleBlur('prize')}
      />
      {prizeError && <Text style={styles.error}>{formik.errors.prize}</Text>}
      {isPending ? (
        <View style={styles.button}>
          <ActivityIndicator />
        </View>
      ) : (
        <CustomButton
          text="ADD"
          disabled={!formik.isValid}
          onCustomButtonPress={() => formik.handleSubmit()}
          style={styles.button}
        />
      )}
      {error ? <Text style={styles.error}>error</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
  },
  input: {
    marginTop: 16,
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.grey,
    fontSize: 16,
  },
  error: {
    fontSize: 10,
    color: colors.danger,
    paddingTop: 8,
  },
  button: {
    marginTop: 32,
    width: 64,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.secondary,
    fontSize: 16,
    fontWeight: '600',
  },
});
