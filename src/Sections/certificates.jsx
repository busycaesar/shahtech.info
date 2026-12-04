import React from "react";
import ListGrid from "@/Components/listGrid";
import ListItem from "@/Components/listItem";

const LOGO_WIDTH = 56;
const VERIFIED_LABEL = { text: "Verified", isActive: false };

const issuerLogo = (domain) => `https://www.google.com/s2/favicons?sz=128&domain=${domain}`;

export default function Certificates({ certificates }) {
  return (
    <div id="certificates" className="content-section">
      <ListGrid>
        {certificates.map((cert) => (
          <ListItem
            key={cert.verifyUrl}
            title={cert.name}
            href={cert.verifyUrl}
            label={VERIFIED_LABEL}
            description={cert.issuer?.name}
            image={cert.issuer && issuerLogo(cert.issuer.domain)}
            imageAspect="1 / 1"
            imageWidth={LOGO_WIDTH}
          />
        ))}
      </ListGrid>
    </div>
  );
}
