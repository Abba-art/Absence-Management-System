import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const mockCredentials = {
    employee: {
      email: 'employe@hrleave.fr',
      password: 'Employe2026!',
      role: 'employee',
      displayName: 'Marie Dubois'
    },
    manager: {
      email: 'manager@hrleave.fr',
      password: 'Manager2026!',
      role: 'manager',
      displayName: 'Jean Martin'
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email?.trim()) {
      newErrors.email = 'L\'adresse e-mail est requise';
    } else if (!validateEmail(formData?.email)) {
      newErrors.email = 'Format d\'e-mail invalide';
    }

    if (!formData?.password?.trim()) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Le mot de passe doit contenir au moins 8 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const employeeMatch = formData?.email === mockCredentials?.employee?.email && 
                           formData?.password === mockCredentials?.employee?.password;
      const managerMatch = formData?.email === mockCredentials?.manager?.email && 
                          formData?.password === mockCredentials?.manager?.password;

      if (employeeMatch) {
        navigate('/employee-dashboard', { 
          state: { 
            user: mockCredentials?.employee 
          } 
        });
      } else if (managerMatch) {
        navigate('/manager-validation', { 
          state: { 
            user: mockCredentials?.manager 
          } 
        });
      } else {
        setErrors({
          submit: 'Identifiants incorrects. Veuillez vérifier votre e-mail et mot de passe.'
        });
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4 md:p-6 lg:p-8">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-accent p-6 md:p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-4">
              <Icon name="Briefcase" size={32} color="#FFFFFF" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              HR Leave Management
            </h1>
            <p className="text-sm md:text-base text-white/90">
              Système de gestion des congés
            </p>
          </div>

          <div className="p-6 md:p-8">
            <div className="mb-6 md:mb-8">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2">
                Bienvenue
              </h2>
              <p className="text-sm md:text-base text-muted-foreground">
                Connectez-vous pour accéder à votre espace
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
              <Input
                type="email"
                name="email"
                label="Adresse e-mail"
                placeholder="votre.email@exemple.fr"
                value={formData?.email}
                onChange={handleInputChange}
                error={errors?.email}
                required
                disabled={isLoading}
              />

              <Input
                type="password"
                name="password"
                label="Mot de passe"
                placeholder="Entrez votre mot de passe"
                value={formData?.password}
                onChange={handleInputChange}
                error={errors?.password}
                required
                disabled={isLoading}
              />

              {errors?.submit && (
                <div className="flex items-start gap-3 p-4 bg-error/10 border border-error/20 rounded-lg">
                  <Icon name="AlertCircle" size={20} className="text-error flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-error">{errors?.submit}</p>
                </div>
              )}

              <Button
                type="submit"
                variant="default"
                fullWidth
                loading={isLoading}
                iconName="LogIn"
                iconPosition="right"
                className="mt-6"
              >
                Se connecter
              </Button>
            </form>

            <div className="mt-6 md:mt-8 pt-6 border-t border-border">
              <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex items-start gap-2 mb-3">
                  <Icon name="Info" size={18} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-xs md:text-sm font-medium text-foreground">
                    Identifiants de démonstration
                  </p>
                </div>
                <div className="space-y-3 text-xs md:text-sm">
                  <div className="bg-background rounded-md p-3">
                    <p className="font-medium text-foreground mb-1">Employé :</p>
                    <p className="text-muted-foreground font-mono">employe@hrleave.fr</p>
                    <p className="text-muted-foreground font-mono">Employe2026!</p>
                  </div>
                  <div className="bg-background rounded-md p-3">
                    <p className="font-medium text-foreground mb-1">Manager :</p>
                    <p className="text-muted-foreground font-mono">manager@hrleave.fr</p>
                    <p className="text-muted-foreground font-mono">Manager2026!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 px-6 py-4 md:px-8 md:py-5 text-center border-t border-border">
            <p className="text-xs md:text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} HR Leave Management. Tous droits réservés.
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs md:text-sm text-muted-foreground">
            Besoin d'aide ? Contactez le support technique
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;