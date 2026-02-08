import React from 'react';
import { PackageItem, ServiceCategory } from './types';

export const NAV_LINKS = [
  { name: 'Services', href: '#services' },
  { name: 'Packages', href: '#packages' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'wills',
    title: 'Core Estate Planning (Wills)',
    iconName: 'ScrollText',
    items: [
      { id: 'simple-ind', title: 'Simple Will for Individuals', description: 'Fundamental asset distribution for single individuals.' },
      { id: 'simple-couple', title: 'Simple Will for Married Couples', description: 'Coordinated planning for spouses to ensure mutual protection.' },
      { id: 'testamentary', title: 'Wills with Testamentary Trusts', description: 'Includes trust provisions for minor children to manage inheritance.' },
      { id: 'pour-over', title: 'Pour-over Wills', description: 'Safety net wills designed to work alongside a Living Trust.' },
    ]
  },
  {
    id: 'trusts',
    title: 'Trust Services',
    iconName: 'ShieldCheck',
    items: [
      { id: 'living-trust', title: 'Revocable Living Trusts', description: 'Avoid probate and maintain privacy with a flexible trust structure.' },
      { id: 'couple-trust', title: 'Married Couple Living Trusts', description: 'Joint or separate trusts tailored for married partners.' },
      { id: 'amendments', title: 'Trust Amendments', description: 'Updates to existing trusts to reflect life changes.' },
      { id: 'restatements', title: 'Trust Restatements', description: 'Complete overhaul of an existing trust while keeping original date.' },
    ]
  },
  {
    id: 'poa',
    title: 'Powers of Attorney',
    iconName: 'FileSignature',
    items: [
      { id: 'financial-poa', title: 'Durable Financial POA', description: 'Designate an agent to handle finances if you become incapacitated.' },
      { id: 'springing-poa', title: 'Springing Power of Attorney', description: 'Active only upon a specific event, typically incapacitation.' },
      { id: 'limited-poa', title: 'Limited Power of Attorney', description: 'Grants specific powers for a limited duration or purpose.' },
    ]
  },
  {
    id: 'healthcare',
    title: 'Healthcare Documents',
    iconName: 'HeartHandshake',
    items: [
      { id: 'hc-proxy', title: 'Healthcare Proxy', description: 'Appoint someone to make medical decisions on your behalf.' },
      { id: 'living-will', title: 'Living Will / Advance Directive', description: 'Outline your wishes regarding end-of-life care.' },
      { id: 'hipaa', title: 'HIPAA Authorization', description: 'Allow loved ones access to your medical information.' },
    ]
  }
];

export const RELATED_SERVICES: ServiceCategory = {
  id: 'related',
  title: 'Related & Additional Services',
  iconName: 'Briefcase',
  items: [
    { id: 'beneficiary', title: 'Beneficiary Review', description: 'Review of life insurance, retirement, and bank accounts.' },
    { id: 'notary', title: 'Notary Services', description: 'Official witnessing for legal document execution.' },
    { id: 'probate', title: 'Probate Assistance', description: 'Guiding executors through the court-supervised estate process.' },
    { id: 'pet-trust', title: 'Pet Trusts', description: 'Ensuring your beloved pets are cared for after you are gone.' },
  ]
};

export const PACKAGES: PackageItem[] = [
  {
    id: 'essential',
    title: 'Essential Package',
    description: 'The fundamental documents every adult needs.',
    recommendedFor: 'Individuals starting their planning journey.',
    features: [
      'Simple Will',
      'Living Will / Advance Healthcare Directive',
      'Durable Financial Power of Attorney'
    ]
  },
  {
    id: 'complete',
    title: 'Complete Trust Package',
    description: 'Comprehensive protection avoiding probate.',
    recommendedFor: 'Homeowners and those wanting privacy.',
    features: [
      'Revocable Living Trust',
      'Pour-over Will',
      'Healthcare Power of Attorney',
      'Living Will',
      'Financial Power of Attorney'
    ]
  },
  {
    id: 'couples',
    title: 'Couples Strategy',
    description: 'Unified planning for partners.',
    recommendedFor: 'Married or committed partners.',
    features: [
      'Mirror Wills or Joint Trust',
      'Spousal Powers of Attorney',
      'Healthcare Directives for Both',
      'Guardianship Nominations (if applicable)'
    ]
  }
];