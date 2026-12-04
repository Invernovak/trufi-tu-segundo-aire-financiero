import { useState } from "react";
import { toast } from "sonner";

interface UseLeadsFormProps<T> {
  schema: any;
  initialValues: T;
  /** Producto del formulario (el origen en GHL lo da el campo "formulario"). */
  segmento: string;
}

export const useLeadsForm = <T extends Record<string, any>>({ schema, initialValues }: UseLeadsFormProps<T>) => {
  const [formData, setFormData] = useState<T>(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const handleInputChange = (field: keyof T, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = schema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof T, string>> = {};
      result.error.errors.forEach((error) => {
        const field = error.path[0] as keyof T;
        fieldErrors[field] = error.message;
      });
      setErrors(fieldErrors);
      toast.error("Por favor corrige los errores en el formulario");
      return false;
    }

    setIsSubmitting(true);

    try {
      // Los datos llegan a GHL mediante el script de seguimiento externo (index.html),
      // que lee los campos del formulario al enviarlo. Aquí solo se confirma al usuario.
      await new Promise((resolve) => setTimeout(resolve, 600));

      setErrors({});
      toast.success("¡Gracias! Hemos recibido tus datos con éxito.");
      // Esperar antes de limpiar para que el seguimiento de GHL alcance a leer los campos
      setTimeout(() => setFormData(initialValues), 1500);
      return true;


    } catch (error: any) {
      console.error('Error en el envío de leads:', error);
      toast.error("Hubo un error al procesar tu solicitud", {
        description: error.message || "Por favor intenta nuevamente más tarde.",
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    setFormData,
    handleInputChange,
    handleSubmit,
    isSubmitting,
    errors,
  };
};
