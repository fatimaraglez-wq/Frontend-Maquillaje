import { useState } from 'preact/hooks';

// Hook sencillo para manejar campos y validaciones de formularios
export const useForm = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();
    const encontrados = validate ? validate(values) : {};
    setErrors(encontrados);
    if (Object.keys(encontrados).length === 0) {
      onSubmit(values);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return { values, setValues, errors, handleChange, handleSubmit, reset };
};
