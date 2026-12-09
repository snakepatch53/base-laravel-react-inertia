<?php

namespace App\Enums;

enum InfoSectionEnum: string
{
    case ASSETS = 'assets';
    case INFO = 'info';
    case CONTACT = 'contact';
    case INTEGRATIONS = 'integrations';
    case ADDITIONAL = 'additional';
}
