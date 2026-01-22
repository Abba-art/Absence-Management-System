import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedNavigation from '../../components/ui/RoleBasedNavigation';
import FormHeader from './components/FormHeader';
import LeaveBalanceCard from './components/LeaveBalanceCard';
import DateRangeSection from './components/DateRangeSection';
import LeaveTypeSection from './components/LeaveTypeSection';
import ReasonSection from './components/ReasonSection';
import FormActions from './components/FormActions';
import SuccessModal from './components/SuccessModal';

const LeaveRequestForm = () => {
  const navigate = useNavigate();

  const mockUser = {
    id: 1,
    displayName: "Sophie Martin",
    email: "sophie.martin@university.fr",
    role: "employee"
  };

  const leaveBalances = [
    { type: "Congé Payé", days: 18 },
    { type: "RTT", days: 5 }
  ];

  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    leaveType: '',
    reason: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.startDate) {
      newErrors.startDate = "La date de début est obligatoire";
    }

    if (!formData?.endDate) {
      newErrors.endDate = "La date de fin est obligatoire";
    }

    if (formData?.startDate && formData?.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      
      if (end < start) {
        newErrors.endDate = "La date de fin doit être après la date de début";
      }

      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      
      if (diffDays > 30) {
        newErrors.endDate = "La durée maximale est de 30 jours";
      }
    }

    if (!formData?.leaveType) {
      newErrors.leaveType = "Le type de congé est obligatoire";
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getLeaveTypeLabel = (value) => {
    const types = {
      'conge_paye': 'Congé Payé',
      'maladie': 'Maladie',
      'conge_sans_solde': 'Congé Sans Solde',
      'conge_parental': 'Congé Parental',
      'formation': 'Formation',
      'evenement_familial': 'Événement Familial'
    };
    return types?.[value] || value;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const duration = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24)) + 1;

      const requestDetails = {
        startDate: formatDate(formData?.startDate),
        endDate: formatDate(formData?.endDate),
        type: getLeaveTypeLabel(formData?.leaveType),
        duration: duration,
        reason: formData?.reason,
        status: 'En attente',
        submittedAt: new Date()?.toLocaleString('fr-FR')
      };

      setSubmittedRequest(requestDetails);
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 1500);
  };

  const handleCancel = () => {
    navigate('/employee-dashboard');
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    navigate('/employee-dashboard');
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavigation user={mockUser} onLogout={handleLogout} />
      <main className="main-content">
        <div className="max-w-4xl mx-auto">
          <FormHeader onCancel={handleCancel} />

          <div className="space-y-6 md:space-y-8">
            <LeaveBalanceCard balances={leaveBalances} />

            <div className="card space-y-6 md:space-y-8">
              <DateRangeSection
                startDate={formData?.startDate}
                endDate={formData?.endDate}
                onStartDateChange={(value) => {
                  setFormData({ ...formData, startDate: value });
                  if (errors?.startDate) {
                    setErrors({ ...errors, startDate: '' });
                  }
                }}
                onEndDateChange={(value) => {
                  setFormData({ ...formData, endDate: value });
                  if (errors?.endDate) {
                    setErrors({ ...errors, endDate: '' });
                  }
                }}
                errors={errors}
              />

              <LeaveTypeSection
                leaveType={formData?.leaveType}
                onLeaveTypeChange={(value) => {
                  setFormData({ ...formData, leaveType: value });
                  if (errors?.leaveType) {
                    setErrors({ ...errors, leaveType: '' });
                  }
                }}
                error={errors?.leaveType}
              />

              <ReasonSection
                reason={formData?.reason}
                onReasonChange={(value) => {
                  setFormData({ ...formData, reason: value });
                }}
                error={errors?.reason}
              />

              <FormActions
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>
        </div>
      </main>
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={handleSuccessModalClose}
        requestDetails={submittedRequest}
      />
    </div>
  );
};

export default LeaveRequestForm;