<?php
function svgUkFlag(int $width = 22): string
{
    $h = (int) round(($width * 18) / 26);
    return '<svg width="' . $width . '" height="' . $h . '" viewBox="0 0 26 18" style="border-radius:4px;border:1px solid #CBD5E1;flex-shrink:0"><rect width="26" height="18" fill="#012169"/><path d="M0,0 L26,18 M26,0 L0,18" stroke="#FFF" stroke-width="3.2"/><path d="M0,0 L26,18 M26,0 L0,18" stroke="#C8102E" stroke-width="1.6"/><path d="M13,0 V18 M0,9 H26" stroke="#FFF" stroke-width="5"/><path d="M13,0 V18 M0,9 H26" stroke="#C8102E" stroke-width="2.8"/></svg>';
}

function svgFlame(int $size = 18): string
{
    return '<svg width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" style="flex-shrink:0"><path d="M12 2C12 2 18 7.6 18 13.4C18 17.6 15.2 21 12 21C8.8 21 6 17.6 6 13.4C6 10.6 7.4 7.8 9.2 6.1C9.1 8.5 10.5 9.8 10.5 9.8C10.2 6.7 12 2 12 2Z" fill="#FF9600"/><path d="M12 10C12 10 15 12.6 15 15.5C15 17.7 13.7 19.5 12 19.5C10.3 19.5 9 17.7 9 15.5C9 13.8 10.4 11.4 12 10Z" fill="#FFD166"/></svg>';
}

function svgShield(int $size = 18): string
{
    return '<svg width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" style="flex-shrink:0"><path d="M12 2L4 5.5V11.5C4 16.8 7.4 21.4 12 22.8C16.6 21.4 20 16.8 20 11.5V5.5L12 2Z" fill="#1CB0F6" stroke="#1899D6" stroke-width="1.4"/><path d="M9.2 12.2L11.2 14.2L15.4 9.8" stroke="#FFF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

function svgEnergy(int $size = 17, string $color = '#58CC02'): string
{
    return '<svg width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" style="flex-shrink:0"><path d="M13 2L4 14H11L10 22L20 10H13L13 2Z" fill="' . $color . '"/></svg>';
}

function svgOwlMascot(string $mood = 'happy', int $size = 76): string
{
    $pupilColor = '#1E293B';
    $extras = '';
    if ($mood === 'glasses') {
        $extras .= '<circle cx="38" cy="40" r="12" fill="none" stroke="#1E293B" stroke-width="2.5"/><circle cx="62" cy="40" r="12" fill="none" stroke="#1E293B" stroke-width="2.5"/><line x1="49" y1="40" x2="51" y2="40" stroke="#1E293B" stroke-width="2.5"/>';
    } elseif ($mood === 'shield') {
        $extras .= '<path d="M29 58 Q50 67 71 58 L69 68 Q50 76 31 68 Z" fill="#1CB0F6"/>';
    } elseif ($mood === 'sad') {
        $extras .= '<circle cx="30" cy="47" r="3" fill="#60A5FA"/>';
    }
    return '<svg width="' . $size . '" height="' . $size . '" viewBox="0 0 100 100" aria-hidden="true">'
        . '<ellipse cx="50" cy="56" rx="34" ry="36" fill="#58CC02"/>'
        . '<ellipse cx="50" cy="64" rx="22" ry="22" fill="#89E219"/>'
        . '<ellipse cx="18" cy="56" rx="8" ry="16" transform="rotate(-12 18 56)" fill="#46A302"/>'
        . '<ellipse cx="82" cy="56" rx="8" ry="16" transform="rotate(12 82 56)" fill="#46A302"/>'
        . '<circle cx="38" cy="40" r="12.5" fill="#FFF"/>'
        . '<circle cx="62" cy="40" r="12.5" fill="#FFF"/>'
        . '<circle cx="40" cy="40" r="6" fill="' . $pupilColor . '"/>'
        . '<circle cx="60" cy="40" r="6" fill="' . $pupilColor . '"/>'
        . '<circle cx="42" cy="38" r="2.1" fill="#FFF"/>'
        . '<circle cx="62" cy="38" r="2.1" fill="#FFF"/>'
        . $extras
        . '<polygon points="45,48 55,48 50,56" fill="#FF9600"/>'
        . '<ellipse cx="38" cy="91" rx="7" ry="4" fill="#FF9600"/>'
        . '<ellipse cx="62" cy="91" rx="7" ry="4" fill="#FF9600"/>'
        . '</svg>';
}
