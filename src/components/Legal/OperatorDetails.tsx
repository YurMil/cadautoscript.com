import React from 'react';
import {LEGAL_ENTITY} from '@site/src/data/legalEntity';

type Row = {label: string; value: React.ReactNode};

const mailto = (address: string) => <a href={`mailto:${address}`}>{address}</a>;

/** The operator's statutory details, from one place, for every legal page. */
export default function OperatorDetails({privacy = false}: {privacy?: boolean}): React.JSX.Element {
  const contact = (privacy && LEGAL_ENTITY.privacyEmail) || LEGAL_ENTITY.email;
  const rows: Row[] = [
    {label: 'Company', value: `${LEGAL_ENTITY.name}, a ${LEGAL_ENTITY.legalForm} registered in ${LEGAL_ENTITY.country}`},
    {label: 'Registry code', value: LEGAL_ENTITY.registryCode},
    {label: 'Address', value: LEGAL_ENTITY.address},
    {label: 'VAT number', value: LEGAL_ENTITY.vatNumber},
    {label: privacy ? 'Privacy contact' : 'Contact', value: contact ? mailto(contact) : ''},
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
