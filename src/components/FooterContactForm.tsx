import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { footerContactFormSchema, type FooterContactForm } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Send, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { trackMetaEvent } from "@/lib/metaPixel";
import { TermsDialog, PrivacyDialog } from "@/components/LegalDialogs";
import PhoneCountryInput from "@/components/PhoneCountryInput";
import { GhlField } from "@/components/GhlField";
import { GHL_FORMS, toE164 } from "@/lib/ghl";
import { isValidPhoneNumber, type CountryCode } from "libphonenumber-js";

const FooterContactForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [pais, setPais] = useState<CountryCode>("CO");

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        setError,
        watch,
        formState: { errors },
    } = useForm<FooterContactForm>({
        resolver: zodResolver(footerContactFormSchema),
        defaultValues: {
            full_name: "",
            telefono: "",
            email: "",
            mensaje: "",
            aceptaTerminos: false,
            aceptaTratamientoDatos: false,
        },
    });

    const onSubmit = async (data: FooterContactForm) => {
        // Validar el número según el país elegido
        if (!isValidPhoneNumber(data.telefono, pais)) {
            setError("telefono", { message: "Número no válido para el país seleccionado" });
            return;
        }

        setIsSubmitting(true);

        try {
            // Los datos llegan a GHL mediante el script de seguimiento externo (index.html),
            // que lee los campos del formulario al enviarlo (incluido "phone" con indicativo).
            await new Promise((resolve) => setTimeout(resolve, 600));

            trackMetaEvent("Lead");

            toast.success("¡Gracias! Hemos recibido tus datos con éxito.", {
                description: "Uno de nuestros asesores comerciales te contactará muy pronto.",
            });

            // Esperar antes de limpiar para que el seguimiento de GHL alcance a leer los campos
            setTimeout(() => {
                reset();
                setPais("CO");
            }, 1500);
        } catch (error: any) {
            console.error('Error submitting form:', error);
            toast.error("Hubo un error al enviar tus datos", {
                description: error.message || "Por favor intenta nuevamente.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white/5 p-5 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div className="mb-3">
                <h3 className="text-lg font-bold text-white mb-0.5">Contáctanos</h3>
                <p className="text-white/70 text-sm leading-snug text-left">
                    Déjanos tus datos y un asesor te contactará pronto
                </p>
            </div>

            <form id="form-contacto-footer" onSubmit={handleSubmit(onSubmit)} className="space-y-2.5">
                {/* Campos invisibles para el seguimiento de GHL */}
                <GhlField name="formulario" value={GHL_FORMS.footer} />
                <GhlField name="phone" value={toE164(watch("telefono"), pais)} />
                {/* Campo "Autorizacion tratamiento de datos" en GHL (opciones Sí / No): "Sí" cuando acepta la política */}
                {watch("aceptaTratamientoDatos") && <GhlField name="autorizacion_tratamiento_de_datos" value="Sí" />}
                <div className="space-y-0.5">
                    <Input
                        {...register("full_name")}
                        placeholder="Nombre completo"
                        className={`h-10 text-sm bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/20 focus:border-white/40 ${errors.full_name ? "border-red-400 focus:border-red-400" : ""
                            }`}
                    />
                    {errors.full_name && (
                        <p className="text-xs text-red-300 ml-1">{errors.full_name.message}</p>
                    )}
                </div>

                <div className="space-y-0.5">
                    <Input
                        {...register("email")}
                        placeholder="Email"
                        type="email"
                        className={`h-10 text-sm bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/20 focus:border-white/40 ${errors.email ? "border-red-400 focus:border-red-400" : ""
                            }`}
                    />
                    {errors.email && (
                        <p className="text-xs text-red-300 ml-1">{errors.email.message}</p>
                    )}
                </div>

                <div className="space-y-0.5">
                    <PhoneCountryInput
                        value={watch("telefono")}
                        onChange={(e) => setValue("telefono", e.target.value, { shouldValidate: !!errors.telefono })}
                        country={pais}
                        onCountryChange={setPais}
                        placeholder="WhatsApp"
                        hasError={!!errors.telefono}
                    />
                    {errors.telefono && (
                        <p className="text-xs text-red-300 ml-1">{errors.telefono.message}</p>
                    )}
                </div>

                <div className="space-y-0.5">
                    <Textarea
                        {...register("mensaje")}
                        placeholder="¿En qué podemos ayudarte?"
                        rows={2}
                        className={`min-h-[70px] text-sm bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/20 focus:border-white/40 resize-none ${errors.mensaje ? "border-red-400 focus:border-red-400" : ""
                            }`}
                    />
                    {errors.mensaje && (
                        <p className="text-xs text-red-300 ml-1">{errors.mensaje.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex items-start gap-2">
                        <Checkbox
                            id="terminos-f"
                            className="mt-0.5 h-4 w-4 border-white/50 data-[state=checked]:bg-trufi-cyan data-[state=checked]:border-trufi-cyan"
                            onCheckedChange={(checked) => setValue("aceptaTerminos", checked === true)}
                            checked={watch("aceptaTerminos")}
                        />
                        <div className="grid gap-0.5 leading-none">
                            <label
                                htmlFor="terminos-f"
                                className="text-xs text-white/70 font-light cursor-pointer hover:text-white/90 transition-colors leading-tight"
                            >
                                Acepto los <TermsDialog><span className="text-white font-medium underline underline-offset-2 decoration-white/40 hover:decoration-white cursor-pointer">Términos y Condiciones</span></TermsDialog>
                            </label>
                            {errors.aceptaTerminos && (
                                <p className="text-xs text-red-300">{errors.aceptaTerminos.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-start gap-2">
                        <Checkbox
                            id="tratamiento-f"
                            className="mt-0.5 h-4 w-4 border-white/50 data-[state=checked]:bg-trufi-cyan data-[state=checked]:border-trufi-cyan"
                            onCheckedChange={(checked) => setValue("aceptaTratamientoDatos", checked === true)}
                            checked={watch("aceptaTratamientoDatos")}
                        />
                        <div className="grid gap-0.5 leading-none">
                            <label
                                htmlFor="tratamiento-f"
                                className="text-xs text-white/70 font-light cursor-pointer hover:text-white/90 transition-colors leading-tight"
                            >
                                Acepto la <PrivacyDialog><span className="text-white font-medium underline underline-offset-2 decoration-white/40 hover:decoration-white cursor-pointer">Política de tratamiento de datos personales</span></PrivacyDialog>
                            </label>
                            {errors.aceptaTratamientoDatos && (
                                <p className="text-xs text-red-300">{errors.aceptaTratamientoDatos.message}</p>
                            )}
                        </div>
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={isSubmitting || !watch("aceptaTerminos") || !watch("aceptaTratamientoDatos")}
                    className="w-full h-10 text-sm bg-white text-trufi-purple-dark hover:bg-white/90 font-bold mt-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Enviando...
                        </>
                    ) : (
                        <>
                            <Send className="mr-2 h-4 w-4" />
                            Enviar
                        </>
                    )}
                </Button>
            </form>
        </div>
    );
};

export default FooterContactForm;