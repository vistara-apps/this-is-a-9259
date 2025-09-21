import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import FormLabel from './ui/FormLabel'

const ContactForms = () => {
  const [activeForm, setActiveForm] = useState('contact')
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [membershipForm, setMembershipForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    interest: ''
  })
  const [emailCapture, setEmailCapture] = useState('')
  const [submitStatus, setSubmitStatus] = useState('')

  const handleContactSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    console.log('Contact form submitted:', contactForm)
    setSubmitStatus('Vaše zpráva byla odeslána. Brzy se vám ozveme!')
    setContactForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitStatus(''), 5000)
  }

  const handleMembershipSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    console.log('Membership form submitted:', membershipForm)
    setSubmitStatus('Vaše přihláška byla odeslána. Brzy se vám ozveme s dalšími informacemi!')
    setMembershipForm({ name: '', email: '', phone: '', address: '', interest: '' })
    setTimeout(() => setSubmitStatus(''), 5000)
  }

  const handleEmailCaptureSubmit = (e) => {
    e.preventDefault()
    // Simulate newsletter signup
    console.log('Newsletter signup:', emailCapture)
    setSubmitStatus('Děkujeme! Byli jste přihlášeni k odběru newsletteru.')
    setEmailCapture('')
    setTimeout(() => setSubmitStatus(''), 5000)
  }

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="heading-1 text-text-primary mb-4">Kontakt</h2>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Máte otázky nebo se chcete přidat k našemu týmu? Neváhejte nás kontaktovat
        </p>
      </div>

      {/* Status Message */}
      {submitStatus && (
        <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
          <p className="text-green-800">{submitStatus}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="lg:col-span-1">
          <Card className="p-8">
            <h3 className="heading-3 text-text-primary mb-6">Kontaktní informace</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="text-primary mt-1" size={20} />
                <div>
                  <p className="font-medium text-text-primary">Email</p>
                  <a href="mailto:info@nkopava.cz" className="text-text-secondary hover:text-primary">
                    info@nkopava.cz
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="text-primary mt-1" size={20} />
                <div>
                  <p className="font-medium text-text-primary">Telefon</p>
                  <a href="tel:+420123456789" className="text-text-secondary hover:text-primary">
                    +420 123 456 789
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="text-primary mt-1" size={20} />
                <div>
                  <p className="font-medium text-text-primary">Adresa</p>
                  <p className="text-text-secondary">
                    Sportovní hala Opava<br />
                    Hradecká 1234<br />
                    746 01 Opava
                  </p>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="font-semibold text-text-primary mb-4">Newsletter</h4>
              <form onSubmit={handleEmailCaptureSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Váš email"
                  value={emailCapture}
                  onChange={(e) => setEmailCapture(e.target.value)}
                  required
                />
                <Button type="submit" variant="primary" size="sm" className="w-full">
                  Přihlásit se
                </Button>
              </form>
            </div>
          </Card>
        </div>

        {/* Forms */}
        <div className="lg:col-span-2">
          {/* Form Tabs */}
          <div className="flex mb-6">
            <Button
              variant={activeForm === 'contact' ? 'primary' : 'ghost'}
              onClick={() => setActiveForm('contact')}
              className="mr-2"
            >
              Obecný kontakt
            </Button>
            <Button
              variant={activeForm === 'membership' ? 'primary' : 'ghost'}
              onClick={() => setActiveForm('membership')}
            >
              Členství v klubu
            </Button>
          </div>

          {/* Contact Form */}
          {activeForm === 'contact' && (
            <Card className="p-8">
              <h3 className="heading-3 text-text-primary mb-6">Napište nám</h3>
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FormLabel htmlFor="contact-name">Jméno *</FormLabel>
                    <Input
                      id="contact-name"
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <FormLabel htmlFor="contact-email">Email *</FormLabel>
                    <Input
                      id="contact-email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <FormLabel htmlFor="contact-subject">Předmět *</FormLabel>
                  <Input
                    id="contact-subject"
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <FormLabel htmlFor="contact-message">Zpráva *</FormLabel>
                  <textarea
                    id="contact-message"
                    rows="4"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    required
                  />
                </div>
                
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  <Send size={16} className="mr-2" />
                  Odeslat zprávu
                </Button>
              </form>
            </Card>
          )}

          {/* Membership Form */}
          {activeForm === 'membership' && (
            <Card className="p-8">
              <h3 className="heading-3 text-text-primary mb-6">Přihlášení do klubu</h3>
              <form onSubmit={handleMembershipSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FormLabel htmlFor="member-name">Celé jméno *</FormLabel>
                    <Input
                      id="member-name"
                      type="text"
                      value={membershipForm.name}
                      onChange={(e) => setMembershipForm({...membershipForm, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <FormLabel htmlFor="member-email">Email *</FormLabel>
                    <Input
                      id="member-email"
                      type="email"
                      value={membershipForm.email}
                      onChange={(e) => setMembershipForm({...membershipForm, email: e.target.value})}
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <FormLabel htmlFor="member-phone">Telefon</FormLabel>
                  <Input
                    id="member-phone"
                    type="tel"
                    value={membershipForm.phone}
                    onChange={(e) => setMembershipForm({...membershipForm, phone: e.target.value})}
                  />
                </div>
                
                <div>
                  <FormLabel htmlFor="member-address">Adresa</FormLabel>
                  <Input
                    id="member-address"
                    type="text"
                    value={membershipForm.address}
                    onChange={(e) => setMembershipForm({...membershipForm, address: e.target.value})}
                  />
                </div>
                
                <div>
                  <FormLabel htmlFor="member-interest">Zájem o *</FormLabel>
                  <select
                    id="member-interest"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    value={membershipForm.interest}
                    onChange={(e) => setMembershipForm({...membershipForm, interest: e.target.value})}
                    required
                  >
                    <option value="">Vyberte možnost</option>
                    <option value="player">Aktivní hraní</option>
                    <option value="youth">Mládežnické kategorie</option>
                    <option value="recreation">Rekreační hraní</option>
                    <option value="volunteer">Dobrovolnictví</option>
                    <option value="other">Jiné</option>
                  </select>
                </div>
                
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  <Send size={16} className="mr-2" />
                  Odeslat přihlášku
                </Button>
              </form>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default ContactForms