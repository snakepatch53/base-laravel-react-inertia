<?php

namespace App\Enums;

enum InfoTypeEnum: string
{
    case TEXT = 'text';
    case TEXTAREA = 'textarea';
    case NUMBER = 'number';
    case IMAGE = 'image';
    case PASSWORD = 'password';
    case TAG = 'tag';
}
