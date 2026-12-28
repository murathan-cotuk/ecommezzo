'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Calendar from './Calendar';
import { sendEmail } from '../services/emailService';
import { useRouter } from 'next/navigation';

export default function KontaktForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Sorular - çoklu seçim için array
    projectType: [],
    budget: [],
    timeline: [],
    experience: [],
    
    // İletişim bilgileri
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    
    // Onaylar
    privacyPolicy: false,
    wantAppointment: false,
    newsletterSubscription: false
  });

  const [showCalendar, setShowCalendar] = useState(false);
  const [appointmentData, setAppointmentData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(5);

  // Teşekkür sayfasında 5 saniye sonra ana sayfaya yönlendirme
  useEffect(() => {
    if (currentStep === questions.length + 1) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            router.push('/');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    } else {
      setCountdown(5);
    }
  }, [currentStep, router]);

  const questions = [
    {
      id: 'project_type',
      question: "Wobei dürfen wir Sie unterstützen?",
      options: [
        { value: 'onlineshop', label: 'Onlineshop' },
        { value: 'marktplatz', label: 'Marktplatz-Beratung' },
        { value: 'marketing', label: 'Marketing' },
        { value: 'other', label: 'Sonstiges' }
      ]
    },
    {
      id: 'budget',
      question: "Welches Budget planen Sie ein?",
      options: [
        { value: 'under-2k', label: 'Unter 2.000 €' },
        { value: '2k-5k', label: '2.000 bis 5.000 €' },
        { value: '5k-10k', label: '5.000 bis 10.000 €' },
        { value: 'über-10k', label: 'Über 10.000 €' }
      ]
    },
    {
      id: 'timeline',
      question: "Wann soll es losgehen?",
      options: [
        { value: 'immediately', label: 'Sofort' },
        { value: '1-3months', label: 'In 1 bis 3 Monaten' },
        { value: '3-6months', label: 'In 3 bis 6 Monaten' },
        { value: 'flexible', label: 'Flexibel' }
      ]
    },
    
  ];

  const handleQuestionAnswer = (questionId, answer) => {
    const fieldNameMap = {
      'project_type': 'projectType',
      'budget': 'budget',
      'timeline': 'timeline',
      'experience': 'experience'
    };
    
    const fieldName = fieldNameMap[questionId];
    
    // Çoklu seçim için array kontrolü
    setFormData(prev => {
      const currentValue = prev[fieldName];
      let newValue;
      
      if (Array.isArray(currentValue)) {
        // Eğer zaten seçiliyse kaldır, değilse ekle
        newValue = currentValue.includes(answer)
          ? currentValue.filter(item => item !== answer)
          : [...currentValue, answer];
      } else {
        // İlk seçim - array oluştur
        newValue = [answer];
      }
      
      return { ...prev, [fieldName]: newValue };
    });

    // Otomatik olarak sonraki soruya geç (500ms sonra)
    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setCurrentStep(questions.length); // İletişim formuna geç
      }
    }, 500);
  };

  const handleNextStep = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(questions.length); // İletişim formuna geç
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Seçilen cevapları metin olarak döndüren fonksiyon
  const getSelectedAnswersText = (fieldName) => {
    const selectedValues = formData[fieldName];
    if (!Array.isArray(selectedValues) || selectedValues.length === 0) return 'Nicht ausgewählt';
    
    const fieldLabels = {
      projectType: {
        'onlineshop': 'Onlineshop',
        'marktplatz': 'Marktplatz-Beratung',
        'marketing': 'Marketing',
        'other': 'Sonstiges'
      },
      budget: {
        'under-2k': 'Unter 2.000 €',
        '2k-5k': '2.000 bis 5.000 €',
        '5k-10k': '5.000 bis 10.000 €',
        'über-10k': 'Über 10.000 €'
      },
      timeline: {
        'immediately': 'Sofort',
        '1-3months': 'In 1 bis 3 Monaten',
        '3-6months': 'In 3 bis 6 Monaten',
        'flexible': 'Flexibel'
      },
    };
    
    return selectedValues.map(value => fieldLabels[fieldName][value]).join(', ');
  };

  const isOptionSelected = (questionId, optionValue) => {
    const fieldNameMap = {
      'project_type': 'projectType',
      'budget': 'budget',
      'timeline': 'timeline',
      'experience': 'experience'
    };
    
    const fieldName = fieldNameMap[questionId];
    const currentValue = formData[fieldName];
    return Array.isArray(currentValue) && currentValue.includes(optionValue);
  };

  const canProceedToNext = (questionId) => {
    const fieldNameMap = {
      'project_type': 'projectType',
      'budget': 'budget',
      'timeline': 'timeline',
      'experience': 'experience'
    };
    
    const fieldName = fieldNameMap[questionId];
    const currentValue = formData[fieldName];
    return Array.isArray(currentValue) && currentValue.length > 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.privacyPolicy) {
      setError('Bitte akzeptieren Sie die Datenschutzerklärung.');
      return;
    }

    if (formData.wantAppointment && !appointmentData) {
      setShowCalendar(true);
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const result = await sendEmail(formData, appointmentData);
      
      if (result.success) {
        try {
          await fetch('/api/contact/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...formData,
              newsletterOptIn: formData.newsletterSubscription,
              appointmentData,
            }),
          });
        } catch (saveError) {
          console.warn('Contact save failed:', saveError);
        }

        setCurrentStep(questions.length + 1); // Teşekkür sayfasına geç
      } else {
        setError(result.message);
      }
    } catch (error) {
      console.error('Error:', error);
      setError('Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCalendarTimeSelect = (appointment) => {
    setAppointmentData(appointment);
    setShowCalendar(false);
  };

  const handleCalendarClose = () => {
    setShowCalendar(false);
  };

  const progress = ((currentStep + 1) / (questions.length + 2)) * 100; // questions.length + iletişim + teşekkür

  const field = (name, label, props = {}) => (
    <label className="field">{label}
      <input value={formData[name]} onChange={(e) => handleInputChange(name, e.target.value)} {...props} />
    </label>
  );
  const tick = (name, label) => (
    <label className="tick">
      <input type="checkbox" checked={formData[name]} onChange={(e) => handleInputChange(name, e.target.checked)} />
      <span>{label}</span>
    </label>
  );
  const question = questions[currentStep];

  return (
    <div className="ask">
      <div className="meter" role="progressbar" aria-label="Fortschritt" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><i style={{ width: `${progress}%` }} /></div>

      {question && (
        <div>
          <h2>{question.question}</h2>
          <div className="choices">
            {question.options.map((option) => (
              <button key={option.value} type="button" className="choice" aria-pressed={isOptionSelected(question.id, option.value)} onClick={() => handleQuestionAnswer(question.id, option.value)}>{option.label}</button>
            ))}
          </div>
          <div className="row">
            {currentStep > 0 ? <button type="button" className="btn line" onClick={handlePreviousStep}>Zurück</button> : <span />}
            {canProceedToNext(question.id) && <button type="button" className="btn line" onClick={handleNextStep}>Weiter</button>}
          </div>
        </div>
      )}

      {currentStep === questions.length && (
        <form onSubmit={handleSubmit}>
          <h2>Wie erreichen wir Sie?</h2>
          <dl className="answers">
            {[['projectType', 'Projekt'], ['budget', 'Budget'], ['timeline', 'Start']].map(([name, label]) => <div key={name}><dt>{label}</dt><dd>{getSelectedAnswersText(name)}</dd></div>)}
          </dl>
          <div className="fields">
            {field('name', 'Name', { type: 'text', required: true, autoComplete: 'name' })}
            {field('email', 'E-Mail', { type: 'email', required: true, autoComplete: 'email' })}
            {field('phone', 'Telefon (optional)', { type: 'tel', autoComplete: 'tel' })}
            {field('company', 'Unternehmen (optional)', { type: 'text', autoComplete: 'organization' })}
            <label className="field all">Ihre Nachricht (optional)
              <textarea rows={4} value={formData.message} onChange={(e) => handleInputChange('message', e.target.value)} />
            </label>
            <div className="all">
              {tick('privacyPolicy', <>Ich akzeptiere die <a href="/datenschutz" target="_blank">Datenschutzerklärung</a> und stimme der Verarbeitung meiner Daten zu.</>)}
              {tick('wantAppointment', 'Ich möchte direkt einen Termin buchen.')}
              {tick('newsletterSubscription', 'Ich möchte den Newsletter mit E-Commerce-Tipps erhalten.')}
              {formData.wantAppointment && appointmentData && (
                <p className="note">Ihr Termin: {appointmentData.formattedDate} um {appointmentData.time} Uhr<button type="button" onClick={() => setAppointmentData(null)}>Ändern</button></p>
              )}
              {error && <p className="note bad" role="alert">{error}</p>}
            </div>
          </div>
          <div className="row">
            <button type="button" className="btn line" onClick={handlePreviousStep}>Zurück</button>
            <button type="submit" className="btn dark" disabled={!formData.privacyPolicy || isSubmitting}>{isSubmitting ? 'Wird gesendet' : formData.wantAppointment ? (appointmentData ? 'Termin buchen' : 'Termin auswählen') : 'Anfrage senden'}</button>
          </div>
        </form>
      )}

      {currentStep === questions.length + 1 && (
        <div>
          <h2>Danke für Ihre Anfrage</h2>
          <p>Wir melden uns innerhalb von 24 Stunden bei Ihnen. In {countdown} Sekunden geht es zurück zur Startseite.</p>
          <div className="row"><button type="button" className="btn dark" onClick={() => router.push('/')}>Zur Startseite</button></div>
        </div>
      )}

      <AnimatePresence>
        {showCalendar && <Calendar onTimeSelect={handleCalendarTimeSelect} onClose={handleCalendarClose} />}
      </AnimatePresence>
    </div>
  );
}
