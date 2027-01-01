import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {LEGAL_ENTITY} from '@site/src/data/legalEntity';

type Row = {label: string; value: React.ReactNode};

type Labels = {
  company: string;
  companyValue: string;
  registryCode: string;
  address: string;
  vatNumber: string;
  contact: string;
  privacyContact: string;
};

/** Labels per site locale. Name, code, address and e-mail are never translated. */
const LABELS: Record<string, Labels> = {
  en: {
    company: 'Company',
    companyValue: `${LEGAL_ENTITY.name}, a ${LEGAL_ENTITY.legalForm} registered in ${LEGAL_ENTITY.country}`,
    registryCode: 'Registry code',
    address: 'Address',
    vatNumber: 'VAT number',
    contact: 'Contact',
    privacyContact: 'Privacy contact',
  },
  ru: {
    company: 'Компания',
    companyValue: `${LEGAL_ENTITY.name}, частное общество с ограниченной ответственностью (osaühing), зарегистрированное в Эстонии`,
    registryCode: 'Регистрационный код',
    address: 'Адрес',
    vatNumber: 'Номер плательщика НДС',
    contact: 'Контакт',
    privacyContact: 'Контакт по вопросам персональных данных',
  },
  ua: {
    company: 'Компанія',
    companyValue: `${LEGAL_ENTITY.name}, приватне товариство з обмеженою відповідальністю (osaühing), зареєстроване в Естонії`,
    registryCode: 'Реєстраційний код',
    address: 'Адреса',
    vatNumber: 'Номер платника ПДВ',
    contact: 'Контакт',
    privacyContact: 'Контакт з питань персональних даних',
  },
  de: {
    company: 'Unternehmen',
    companyValue: `${LEGAL_ENTITY.name}, eine in Estland eingetragene Gesellschaft mit beschränkter Haftung (osaühing)`,
    registryCode: 'Registercode',
    address: 'Anschrift',
    vatNumber: 'Umsatzsteuer-Identifikationsnummer',
    contact: 'Kontakt',
    privacyContact: 'Kontakt für Datenschutzanfragen',
  },
  es: {
    company: 'Empresa',
    companyValue: `${LEGAL_ENTITY.name}, sociedad de responsabilidad limitada (osaühing) registrada en Estonia`,
    registryCode: 'Código de registro',
    address: 'Dirección',
    vatNumber: 'Número de IVA',
    contact: 'Contacto',
    privacyContact: 'Contacto de privacidad',
  },
  et: {
    company: 'Ettevõte',
    companyValue: `${LEGAL_ENTITY.name}, Eestis registreeritud osaühing`,
    registryCode: 'Registrikood',
    address: 'Aadress',
    vatNumber: 'Käibemaksukohustuslase number',
    contact: 'Kontakt',
    privacyContact: 'Andmekaitse kontakt',
  },
};

const mailto = (address: string) => <a href={`mailto:${address}`}>{address}</a>;

/** The operator's statutory details, from one place, for every legal page. */
export default function OperatorDetails({privacy = false}: {privacy?: boolean}): React.JSX.Element {
  const {i18n} = useDocusaurusContext();
  const labels = LABELS[i18n.currentLocale] ?? LABELS.en;
  const contact = (privacy && LEGAL_ENTITY.privacyEmail) || LEGAL_ENTITY.email;
  const rows: Row[] = [
    {label: labels.company, value: labels.companyValue},
    {label: labels.registryCode, value: LEGAL_ENTITY.registryCode},
    {label: labels.address, value: LEGAL_ENTITY.address},
    {label: labels.vatNumber, value: LEGAL_ENTITY.vatNumber},
    {label: privacy ? labels.privacyContact : labels.contact, value: contact ? mailto(contact) : ''},
  ].filter((row) => row.value !== '');

  return (
    <dl>
      {rows.map((row) => (
        <React.Fragment key={row.label}>
          <dt>
            <strong>{row.label}</strong>
          </dt>
          <dd>{row.value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}
