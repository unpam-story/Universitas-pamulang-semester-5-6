import { Component } from 'solid-js';
import { 
  ArrowLeft, ArrowRight, ArrowUp, ArrowDown,
  Home, User, Settings, Search, Bell, Phone, Mail,
  MapPin, Map, Navigation, Route, 
  QrCode, Camera, CameraOff, RotateCcw,
  Bike, Battery, Zap, Leaf, Shield, Heart,
  Clock, Calendar, Trophy, Award, Star, Crown,
  CheckCircle, Check, XCircle, X, AlertTriangle, Info,
  Plus, PlusCircle, Minus, Play, Pause,
  Lock, Unlock, Eye, EyeOff, Download, Upload,
  MessageCircle, Share, ThumbsUp, ThumbsDown,
  CreditCard, Wallet, Gift, ShoppingCart,
  Users, UserPlus, 
  BookOpen, HelpCircle, PlayCircle, FileText,
  ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
  MoreHorizontal, MoreVertical, Menu, Grid,
  List, Filter,
  Image, Volume2, VolumeX,
  Sun, Moon, CloudRain, Cloud,
  Target, Compass, Mountain, Activity,
  TrendingUp, TrendingDown, BarChart, PieChart,
  Globe, Link, ExternalLink, Copy,
  Folder, File, Save, Edit, Trash,
  RefreshCw, RotateCw, ZoomIn, ZoomOut,
  Maximize, Minimize, Square, Circle
} from 'lucide-solid';

const iconMap = {
  // Navigation
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  'arrow-down': ArrowDown,
  'home': Home,
  'user': User,
  'settings': Settings,
  'search': Search,
  'bell': Bell,
  'phone': Phone,
  'mail': Mail,

  // Location & Maps
  'map-pin': MapPin,
  'map': Map,
  'navigation': Navigation,
  'route': Route,

  // Camera & QR
  'qr-code': QrCode,
  'camera': Camera,
  'camera-off': CameraOff,
  'rotate-ccw': RotateCcw,

  // UNPAM Bike Specific
  'bike': Bike,
  'battery': Battery,
  'zap': Zap,
  'leaf': Leaf,
  'shield': Shield,
  'heart': Heart,

  // Time & Calendar
  'clock': Clock,
  'calendar': Calendar,

  // Achievements & Rewards
  'trophy': Trophy,
  'award': Award,
  'star': Star,
  'crown': Crown,

  // Status & Feedback
  'check-circle': CheckCircle,
  'check': Check,
  'x-circle': XCircle,
  'x': X,
  'alert-triangle': AlertTriangle,
  'info': Info,

  // Actions
  'plus': Plus,
  'plus-circle': PlusCircle,
  'minus': Minus,
  'play': Play,
  'pause': Pause,
  'play-circle': PlayCircle,

  // Security
  'lock': Lock,
  'unlock': Unlock,
  'eye': Eye,
  'eye-off': EyeOff,

  // File Operations
  'download': Download,
  'upload': Upload,

  // Social & Communication
  'message-circle': MessageCircle,
  'share': Share,
  'thumbs-up': ThumbsUp,
  'thumbs-down': ThumbsDown,

  // Payment & Shopping
  'credit-card': CreditCard,
  'wallet': Wallet,
  'gift': Gift,
  'shopping-cart': ShoppingCart,

  // Community
  'users': Users,
  'user-plus': UserPlus,

  // Education & Help
  'book-open': BookOpen,
  'help-circle': HelpCircle,
  'file-text': FileText,

  // Navigation Elements
  'chevron-down': ChevronDown,
  'chevron-up': ChevronUp,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'more-horizontal': MoreHorizontal,
  'more-vertical': MoreVertical,
  'menu': Menu,
  'grid': Grid,

  // Lists & Sorting
  'list': List,
  'filter': Filter,

  // Media
  'image': Image,
  'volume-2': Volume2,
  'volume-x': VolumeX,

  // Weather & Environment
  'sun': Sun,
  'moon': Moon,
  'cloud-rain': CloudRain,
  'cloud': Cloud,

  // Activities & Sports
  'target': Target,
  'compass': Compass,
  'mountain': Mountain,
  'activity': Activity,

  // Analytics & Charts
  'trending-up': TrendingUp,
  'trending-down': TrendingDown,
  'bar-chart': BarChart,
  'pie-chart': PieChart,

  // Web & Links
  'globe': Globe,
  'link': Link,
  'external-link': ExternalLink,
  'copy': Copy,

  // File System
  'folder': Folder,
  'file': File,
  'save': Save,
  'edit': Edit,
  'trash': Trash,

  // Transforms
  'refresh': RefreshCw,
  'rotate-cw': RotateCw,
  'zoom-in': ZoomIn,
  'zoom-out': ZoomOut,
  'maximize': Maximize,
  'minimize': Minimize,

  // Shapes
  'square': Square,
  'circle': Circle,

  // Aliases for compatibility
  'smartphone': User,
  'shield-check': Shield,
  'align-center': Target,
  'graduation-cap': User,
  'flashlight': Zap,
  'crosshair': Target
};

interface IconProps {
  name: string;
  size?: number;
  class?: string;
}

export const Icon: Component<IconProps> = (props) => {
  const IconComponent = iconMap[props.name as keyof typeof iconMap];
  
  if (!IconComponent) {
    console.warn(`Icon "${props.name}" not found`);
    return <div class={`w-${props.size || 4} h-${props.size || 4} ${props.class || ''} bg-gray-300 rounded flex items-center justify-center text-xs`}>?</div>;
  }

  return <IconComponent size={props.size || 16} class={props.class || ''} />;
};

export default Icon; 