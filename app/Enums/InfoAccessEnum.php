<?php

namespace App\Enums;

enum InfoAccessEnum: string
{
    case UNLOCKED = 'unlocked';
    case UNLOCKEABLE = 'unlockable';
    case LOCKED = 'locked';
}
