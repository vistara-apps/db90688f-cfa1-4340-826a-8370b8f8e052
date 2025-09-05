import React, { useState } from 'react';
import Head from 'next/head';
import AppShell from '@/components/AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { cn } from '@/lib/utils';

interface RightItem {
  id: string;
  title: string;
  description: string;
  whatToSay?: string[];
  whatNotToSay?: string[];
  category: 'miranda' | 'search' | 'recording' | 'traffic' | 'arrest';
  isEssential?: boolean;
}

interface ScriptItem {
  situation: string;
  script: string;
  language: 'en' | 'es';
}

const RightsPage: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'es'>('en');
  const [expandedRight, setExpandedRight] = useState<string | null>(null);

  // Core rights information
  const rights: RightItem[] = [
    {
      id: 'remain-silent',
      title: 'Right to Remain Silent',
      description: 'You have the constitutional right to remain silent during any police encounter.',
      whatToSay: [
        '"I am exercising my right to remain silent."',
        '"I want to speak to a lawyer."',
        '"I do not consent to any searches."'
      ],
      whatNotToSay: [
        'Don\'t volunteer information',
        'Don\'t lie or provide false information',
        'Don\'t resist or argue'
      ],
      category: 'miranda',
      isEssential: true,
    },
    {
      id: 'refuse-search',
      title: 'Right to Refuse Searches',
      description: 'You can refuse consent to search your person, belongings, car, or home without a warrant.',
      whatToSay: [
        '"I do not consent to any searches."',
        '"Do you have a warrant?"',
        '"I am not resisting, but I do not consent."'
      ],
      whatNotToSay: [
        'Don\'t physically resist',
        'Don\'t touch the officer',
        'Don\'t run away'
      ],
      category: 'search',
      isEssential: true,
    },
    {
      id: 'record-police',
      title: 'Right to Record',
      description: 'You have the right to record police officers performing their duties in public.',
      whatToSay: [
        '"I am recording this interaction for my safety."',
        '"This is my right to record in public."',
        '"I am not interfering with your duties."'
      ],
      whatNotToSay: [
        'Don\'t get too close',
        'Don\'t interfere with the investigation',
        'Don\'t be confrontational'
      ],
      category: 'recording',
      isEssential: true,
    },
    {
      id: 'ask-free-to-leave',
      title: 'Right to Leave',
      description: 'You have the right to ask if you are free to leave during a police encounter.',
      whatToSay: [
        '"Am I free to leave?"',
        '"Am I being detained?"',
        '"What is the reason for this stop?"'
      ],
      whatNotToSay: [
        'Don\'t just walk away without asking',
        'Don\'t ignore the officer',
        'Don\'t be rude or confrontational'
      ],
      category: 'traffic',
    },
    {
      id: 'lawyer-request',
      title: 'Right to an Attorney',
      description: 'You have the right to request an attorney before answering any questions.',
      whatToSay: [
        '"I want to speak to a lawyer."',
        '"I will not answer questions without my attorney present."',
        '"Please contact my attorney."'
      ],
      whatNotToSay: [
        'Don\'t answer questions after requesting a lawyer',
        'Don\'t waive your right to counsel',
        'Don\'t sign anything without legal advice'
      ],
      category: 'arrest',
      isEssential: true,
    },
  ];

  // Multilingual scripts
  const scripts: ScriptItem[] = [
    {
      situation: 'Traffic Stop',
      script: 'I am exercising my right to remain silent. I do not consent to any searches. Am I free to leave?',
      language: 'en',
    },
    {
      situation: 'Traffic Stop',
      script: 'Estoy ejerciendo mi derecho a permanecer en silencio. No consiento a ninguna búsqueda. ¿Soy libre de irme?',
      language: 'es',
    },
    {
      situation: 'Home Visit',
      script: 'I do not consent to you entering my home. Do you have a warrant? I want to speak to a lawyer.',
      language: 'en',
    },
    {
      situation: 'Home Visit',
      script: 'No consiento que entren a mi casa. ¿Tienen una orden judicial? Quiero hablar con un abogado.',
      language: 'es',
    },
    {
      situation: 'Street Encounter',
      script: 'Am I being detained? I am exercising my right to remain silent. I do not consent to any searches.',
      language: 'en',
    },
    {
      situation: 'Street Encounter',
      script: '¿Estoy siendo detenido? Estoy ejerciendo mi derecho a permanecer en silencio. No consiento a ninguna búsqueda.',
      language: 'es',
    },
  ];

  const categoryLabels = {
    miranda: 'Miranda Rights',
    search: 'Search Rights',
    recording: 'Recording Rights',
    traffic: 'Traffic Stops',
    arrest: 'Arrest Procedures',
  };

  const categoryIcons = {
    miranda: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    search: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    recording: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    traffic: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    arrest: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  };

  const filteredScripts = scripts.filter(script => script.language === selectedLanguage);

  return (
    <>
      <Head>
        <title>Know Your Rights - Citizen's Shield</title>
        <meta name="description" content="Essential legal rights and what to say during police encounters" />
      </Head>

      <AppShell>
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-display text-text-primary mb-2">
              Know Your Rights
            </h1>
            <p className="text-body text-text-secondary">
              Essential legal guidance for police encounters
            </p>
          </div>

          {/* Language Toggle */}
          <div className="flex justify-center">
            <div className="inline-flex rounded-lg bg-surface border border-border p-1">
              <button
                onClick={() => setSelectedLanguage('en')}
                className={cn(
                  'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                  selectedLanguage === 'en'
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                English
              </button>
              <button
                onClick={() => setSelectedLanguage('es')}
                className={cn(
                  'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                  selectedLanguage === 'es'
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                Español
              </button>
            </div>
          </div>

          <Tabs defaultValue="rights" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="rights">Your Rights</TabsTrigger>
              <TabsTrigger value="scripts">What to Say</TabsTrigger>
            </TabsList>

            <TabsContent value="rights" className="space-y-4">
              {/* Essential Rights First */}
              <div>
                <h2 className="text-heading text-text-primary mb-4 flex items-center">
                  <span className="w-2 h-2 bg-error-500 rounded-full mr-2"></span>
                  Essential Rights
                </h2>
                <div className="grid gap-4">
                  {rights.filter(right => right.isEssential).map((right) => (
                    <Card
                      key={right.id}
                      className={cn(
                        'cursor-pointer transition-all duration-200',
                        expandedRight === right.id && 'ring-2 ring-primary/20'
                      )}
                      onClick={() => setExpandedRight(expandedRight === right.id ? null : right.id)}
                    >
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="p-2 bg-primary/10 text-primary rounded-lg mr-3">
                              {categoryIcons[right.category]}
                            </div>
                            <div>
                              <h3 className="text-heading">{right.title}</h3>
                              <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-full">
                                {categoryLabels[right.category]}
                              </span>
                            </div>
                          </div>
                          <svg
                            className={cn(
                              'w-5 h-5 transition-transform',
                              expandedRight === right.id && 'rotate-180'
                            )}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </CardTitle>
                      </CardHeader>
                      
                      <CardContent>
                        <p className="text-text-secondary mb-4">{right.description}</p>
                        
                        {expandedRight === right.id && (
                          <div className="space-y-4 animate-fade-in">
                            {right.whatToSay && (
                              <div>
                                <h4 className="text-sm font-semibold text-success-500 mb-2">✓ What to Say:</h4>
                                <ul className="space-y-1">
                                  {right.whatToSay.map((phrase, index) => (
                                    <li key={index} className="text-sm text-text-secondary pl-4 border-l-2 border-success-500/20">
                                      {phrase}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            
                            {right.whatNotToSay && (
                              <div>
                                <h4 className="text-sm font-semibold text-error-500 mb-2">✗ What NOT to Do:</h4>
                                <ul className="space-y-1">
                                  {right.whatNotToSay.map((phrase, index) => (
                                    <li key={index} className="text-sm text-text-secondary pl-4 border-l-2 border-error-500/20">
                                      {phrase}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Other Rights */}
              <div>
                <h2 className="text-heading text-text-primary mb-4">Additional Rights</h2>
                <div className="grid gap-4">
                  {rights.filter(right => !right.isEssential).map((right) => (
                    <Card
                      key={right.id}
                      className={cn(
                        'cursor-pointer transition-all duration-200',
                        expandedRight === right.id && 'ring-2 ring-primary/20'
                      )}
                      onClick={() => setExpandedRight(expandedRight === right.id ? null : right.id)}
                    >
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="p-2 bg-surface border border-border rounded-lg mr-3">
                              {categoryIcons[right.category]}
                            </div>
                            <div>
                              <h3 className="text-heading">{right.title}</h3>
                              <span className="text-xs text-text-secondary bg-surface border border-border px-2 py-1 rounded-full">
                                {categoryLabels[right.category]}
                              </span>
                            </div>
                          </div>
                          <svg
                            className={cn(
                              'w-5 h-5 transition-transform',
                              expandedRight === right.id && 'rotate-180'
                            )}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </CardTitle>
                      </CardHeader>
                      
                      <CardContent>
                        <p className="text-text-secondary mb-4">{right.description}</p>
                        
                        {expandedRight === right.id && (
                          <div className="space-y-4 animate-fade-in">
                            {right.whatToSay && (
                              <div>
                                <h4 className="text-sm font-semibold text-success-500 mb-2">✓ What to Say:</h4>
                                <ul className="space-y-1">
                                  {right.whatToSay.map((phrase, index) => (
                                    <li key={index} className="text-sm text-text-secondary pl-4 border-l-2 border-success-500/20">
                                      {phrase}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            
                            {right.whatNotToSay && (
                              <div>
                                <h4 className="text-sm font-semibold text-error-500 mb-2">✗ What NOT to Do:</h4>
                                <ul className="space-y-1">
                                  {right.whatNotToSay.map((phrase, index) => (
                                    <li key={index} className="text-sm text-text-secondary pl-4 border-l-2 border-error-500/20">
                                      {phrase}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="scripts" className="space-y-4">
              <div className="grid gap-4">
                {filteredScripts.map((script, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <div className="p-2 bg-accent/10 text-accent rounded-lg mr-3">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                        </div>
                        {script.situation}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-surface/50 border border-border rounded-lg p-4">
                        <p className="text-text-primary font-medium italic">
                          "{script.script}"
                        </p>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <span className="text-xs text-text-secondary">
                          {selectedLanguage === 'en' ? 'English' : 'Español'}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigator.clipboard?.writeText(script.script)}
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Copy
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Emergency Notice */}
          <Card className="bg-warning-500/10 border-warning-500/20">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-2 bg-warning-500 text-white rounded-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-heading font-semibold text-text-primary mb-2">
                    Important Reminder
                  </h3>
                  <p className="text-caption text-text-secondary">
                    These rights apply in the United States. Laws may vary by state and situation. 
                    Always prioritize your safety. If you feel threatened, comply with orders and 
                    address legal issues later with an attorney.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    </>
  );
};

export default RightsPage;

