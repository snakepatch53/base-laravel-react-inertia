import { cn } from '@/lib/utils';
import type { InfoT } from '@/types';
import { Link } from '@inertiajs/react';
import { getLegalPlaceholders } from '@/lib/legal';

export default function TermsContent({ info }: { info: InfoT }) {
    const { name, address, email, phone, website } = getLegalPlaceholders(info);
    const contactUrl = `${website}/contact`;

    return (
        <article className={cn('prose prose-slate dark:prose-invert max-w-none')}>
            <h1>Terms and Conditions</h1>
            <p>
                Welcome to {name}. These terms and conditions outline the rules and regulations for the use of the {name} website, located at{' '}
                <a href={website} target="_blank" rel="noopener noreferrer">
                    {website}
                </a>
                .
            </p>
            <p>
                By accessing this website, we assume you accept these terms and conditions. Do not continue to use {name} if you do not agree to take
                all of the terms and conditions stated on this page.
            </p>

            <h2>SMS Communications</h2>
            <p>
                <strong>Program Name:</strong> {name} SMS Alerts
            </p>
            <p>
                <strong>Description:</strong> By voluntarily providing your mobile number and opting in via our website form at{' '}
                <a href={contactUrl}>{contactUrl}</a>, you agree to receive recurring text messages from {name}. These may include roofing estimate
                reminders, appointment confirmations, storm damage follow-ups, project updates, promotional offers, and customer support messages related
                to roofing repair and replacement services.
            </p>
            <p>
                <strong>Opt-In Method:</strong> You may opt in by submitting your phone number via our online contact form and checking the optional
                consent boxes that describe the types of messages you wish to receive.
            </p>
            <p>
                <strong>Message Frequency:</strong> Message frequency may vary based on your interaction with our services.
            </p>
            <p>
                <strong>Opt-Out Instructions:</strong> To stop receiving SMS messages, you may reply &quot;STOP&quot; at any time. After opting out,
                you will no longer receive text messages from us unless you re-subscribe.
            </p>
            <p>
                <strong>Rejoining Instructions:</strong> To rejoin our SMS program after opting out, text &quot;START&quot; to the original number or
                contact our support team to re-enroll.
            </p>
            <p>
                <strong>Help Instructions:</strong> For assistance, reply &quot;HELP&quot; to any message or contact our customer support at {email}.
            </p>
            <p>
                <strong>Message and Data Rates Disclaimer:</strong> Message and data rates may apply. You are responsible for any charges billed by your
                mobile carrier.
            </p>
            <p>
                <strong>Carrier Liability Disclaimer:</strong> Wireless carriers are not liable for delayed or undelivered messages.
            </p>
            <p>
                <strong>Privacy Policy:</strong> To learn how we use and protect your data, please review our{' '}
                <Link href={route('web.privacy-policy')}>Privacy Policy</Link>.
            </p>
            <p>
                <strong>Compliance with Industry Standards:</strong> {name} complies with all applicable industry standards for SMS communications,
                including those set forth by the Cellular Telecommunications Industry Association (CTIA).
            </p>
            <p>
                <strong>Legal Compliance Note:</strong> All SMS communications are conducted in compliance with applicable laws, including the Telephone
                Consumer Protection Act (TCPA) and other federal and state regulations.
            </p>

            <h2>Terminology</h2>
            <p>
                The following terminology applies to these Terms and Conditions, Privacy Statement, and Disclaimer Notice and all Agreements:
                &quot;Client,&quot; &quot;You,&quot; and &quot;Your&quot; refer to you, the person logging on to this website and compliant with the
                Company&apos;s terms and conditions. &quot;The Company,&quot; &quot;Ourselves,&quot; &quot;We,&quot; &quot;Our,&quot; and
                &quot;Us&quot; refer to our Company. &quot;Party,&quot; &quot;Parties,&quot; or &quot;Us&quot; refer to both the Client and ourselves.
            </p>

            <h2>Cookies</h2>
            <p>
                We employ the use of cookies. By accessing {name}, you agree to use cookies in agreement with the {name}{' '}
                <Link href={route('web.privacy-policy')}>Privacy Policy</Link>.
            </p>

            <h2>License</h2>
            <p>
                Unless otherwise stated, {name} and/or its licensors own the intellectual property rights for all material on {name}. All intellectual
                property rights are reserved. You may access this from {name} for your own personal use subject to restrictions set in these terms and
                conditions.
            </p>
            <p>You must not:</p>
            <ul>
                <li>Republish material from {name}</li>
                <li>Sell, rent, or sub-license material from {name}</li>
                <li>Reproduce, duplicate, or copy material from {name}</li>
                <li>Redistribute content from {name}</li>
            </ul>

            <h2>Comments and User Content</h2>
            <p>
                Parts of this website may offer an opportunity for users to post and exchange opinions and information. {name} does not filter, edit,
                publish, or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of {name}, its agents,
                and/or affiliates.
            </p>
            <p>
                {name} reserves the right to monitor all Comments and to remove any Comments that are inappropriate, offensive, or cause a breach of these
                Terms and Conditions.
            </p>

            <h2>Hyperlinking to Our Content</h2>
            <p>The following organizations may link to our website without prior written approval:</p>
            <ul>
                <li>Government agencies</li>
                <li>Search engines</li>
                <li>News organizations</li>
                <li>Online directory distributors</li>
                <li>System-wide Accredited Businesses</li>
            </ul>

            <h2>iFrames</h2>
            <p>
                Without prior approval and written permission, you may not create frames around our webpages that alter the visual presentation or
                appearance of our website.
            </p>

            <h2>Content Liability</h2>
            <p>
                We are not responsible for any content that appears on your website. You agree to protect and defend us against all claims that arise
                from your website.
            </p>

            <h2>Reservation of Rights</h2>
            <p>
                We reserve the right to request that you remove all links or any particular link to our Website. We also reserve the right to amend
                these terms and conditions and linking policy at any time.
            </p>

            <h2>Removal of Links from Our Website</h2>
            <p>
                If you find any link on our Website that is offensive for any reason, you may contact us. We will consider requests to remove links but
                are not obligated to do so or to respond directly.
            </p>

            <h2>Disclaimer</h2>
            <p>
                To the maximum extent permitted by applicable law, we exclude all representations, warranties, and conditions relating to our website and
                the use of this website. Nothing in this disclaimer will limit or exclude our or your liability for death or personal injury, fraud or
                fraudulent misrepresentation, or any liabilities that are not permitted under applicable law.
            </p>
            <p>
                As long as the website and the information and services on the website are provided free of charge, we will not be liable for any loss
                or damage of any nature.
            </p>

            <h2>Contact Us</h2>
            <p>For any questions regarding these Terms and Conditions, please contact us at:</p>
            <ul>
                <li>{name}</li>
                <li>{email}</li>
                <li>{phone}</li>
                <li>
                    <a href={website} target="_blank" rel="noopener noreferrer">
                        {website}
                    </a>
                </li>
                <li>{address}</li>
            </ul>
        </article>
    );
}
