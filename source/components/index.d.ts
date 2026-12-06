// MIT License, (c) 2026 Thomas Sprock. The name, the mark and the wordmark are not licensed.
import type * as React from 'react';

/** Stufe der Spektralreihe: o Blue, b Ice, a Silver, g Gold, k Amber, m Red. */
export type TintKey = 'o' | 'b' | 'a' | 'g' | 'k' | 'm';
/** Register: stage für Bühne und Lesestrecke, compact für Werkzeuge. */
export type RegisterName = 'stage' | 'compact';
export type Tone = 'ok' | 'alert' | 'neutral' | 'accent';
type Div = React.HTMLAttributes<HTMLDivElement>;

// ── Marke ──
export interface TintProps extends Div { tint?: TintKey; theme?: 'dark' | 'light'; as?: keyof JSX.IntrinsicElements }
export declare function Tint(props: TintProps): React.ReactElement;
export interface TintPickerProps extends Omit<Div, 'onChange'> { value?: TintKey; defaultValue?: TintKey; onChange?: (tint: TintKey) => void; label?: boolean | React.ReactNode }
export declare function TintPicker(props: TintPickerProps): React.ReactElement;
export interface RegisterProps extends Div { value?: RegisterName; as?: keyof JSX.IntrinsicElements }
export declare function Register(props: RegisterProps): React.ReactElement;
export interface GlyphProps extends React.SVGAttributes<SVGSVGElement> { size?: number; form?: 'auto' | 'full' | 'small'; title?: string }
export declare function Glyph(props: GlyphProps): React.ReactElement;
export interface BrandProps extends React.HTMLAttributes<HTMLElement> { name?: string; sub?: React.ReactNode; glyph?: boolean; href?: string }
export declare function Brand(props: BrandProps): React.ReactElement;
export interface OrbitSatellite { orbit?: 1 | 2 | 3; angle?: number; tone?: 'accent' | 'counter' | 'ok' | 'alert' }
export interface OrbitMotifProps extends React.SVGAttributes<SVGSVGElement> { variant?: 'belt' | 'cross'; orbits?: 1 | 2 | 3; satellites?: OrbitSatellite[] }
export declare function OrbitMotif(props: OrbitMotifProps): React.ReactElement;
/** The live scene. `variant` defaults to 'pulsar'. Pages without React use standalone/scene.js (window.TSprockScene). */
export interface SceneProps extends Div { variant?: 'pulsar' | 'core'; tint?: TintKey; focus?: number; density?: 'full' | 'light'; paused?: boolean }
/** Braucht window.THREE (three.js r158, klassisches Build); sonst erscheint ein statisches SVG (OrbitMotif oder Glyph). */
export declare function Scene(props: SceneProps): React.ReactElement;

// ── Aktionen ──
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: RegisterName; block?: boolean; loading?: boolean; href?: string; iconLeft?: React.ReactNode; iconRight?: React.ReactNode }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { label: string; size?: RegisterName }
export declare function IconButton(props: IconButtonProps): React.ReactElement;
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> { quiet?: boolean; external?: boolean }
export declare function Link(props: LinkProps): React.ReactElement;
export interface SegmentedControlProps { options: Array<{ value: string; label: React.ReactNode }>; value?: string; defaultValue?: string; onChange?: (value: string) => void; size?: RegisterName; 'aria-label'?: string; className?: string }
export declare function SegmentedControl(props: SegmentedControlProps): React.ReactElement;

// ── Formulare ──
export interface FieldProps { label?: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; size?: RegisterName; className?: string; children: React.ReactElement }
export declare function Field(props: FieldProps): React.ReactElement;
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'prefix' | 'size'> { prefix?: React.ReactNode; suffix?: React.ReactNode; invalid?: boolean; size?: RegisterName }
export declare function Input(props: InputProps): React.ReactElement;
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { invalid?: boolean; size?: RegisterName }
export declare function Textarea(props: TextareaProps): React.ReactElement;
export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> { options?: Array<{ value: string; label: string }>; invalid?: boolean; size?: RegisterName }
export declare function Select(props: SelectProps): React.ReactElement;
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> { label?: React.ReactNode; size?: RegisterName }
export declare function Checkbox(props: CheckboxProps): React.ReactElement;
export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> { label?: React.ReactNode; size?: RegisterName }
export declare function Radio(props: RadioProps): React.ReactElement;
export interface RadioGroupProps { legend?: React.ReactNode; name?: string; options: Array<{ value: string; label: React.ReactNode; disabled?: boolean }>; value?: string; defaultValue?: string; onChange?: (value: string) => void; row?: boolean; size?: RegisterName; className?: string }
export declare function RadioGroup(props: RadioGroupProps): React.ReactElement;
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> { label?: React.ReactNode; size?: RegisterName }
export declare function Switch(props: SwitchProps): React.ReactElement;

// ── Status ──
export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> { tone?: Tone }
export declare function StatusDot(props: StatusDotProps): React.ReactElement;
export interface ChipProps extends React.HTMLAttributes<HTMLElement> { tone?: Tone; selected?: boolean; count?: number | string; size?: RegisterName }
export declare function Chip(props: ChipProps): React.ReactElement;
export interface KbdProps extends React.HTMLAttributes<HTMLElement> {}
export declare function Kbd(props: KbdProps): React.ReactElement;
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> { name: string; size?: 'lg' }
export declare function Avatar(props: AvatarProps): React.ReactElement;
export interface CalloutProps extends Omit<Div, 'title'> { tone?: 'info' | 'ok' | 'alert'; title?: React.ReactNode; size?: RegisterName }
export declare function Callout(props: CalloutProps): React.ReactElement;
export interface ToastProps extends Div { tone?: Tone; action?: React.ReactNode; onClose?: () => void }
export declare function Toast(props: ToastProps): React.ReactElement;
export interface ProgressProps extends Div { value: number; max?: number; label?: React.ReactNode; valueLabel?: React.ReactNode; tone?: 'alert'; inline?: boolean }
export declare function Progress(props: ProgressProps): React.ReactElement;
export interface RingGaugeProps extends React.HTMLAttributes<HTMLSpanElement> { value: number; max?: number; size?: number; variant?: RegisterName; display?: React.ReactNode; label?: React.ReactNode; tone?: 'alert' }
export declare function RingGauge(props: RingGaugeProps): React.ReactElement;
export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> { size?: number; label?: string }
export declare function Spinner(props: SpinnerProps): React.ReactElement;
export interface EmptyStateProps extends Omit<Div, 'title'> { title: React.ReactNode; text?: React.ReactNode; action?: React.ReactNode; motif?: React.ReactNode | null; size?: RegisterName }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;
export interface TooltipProps extends React.HTMLAttributes<HTMLSpanElement> { label: React.ReactNode; open?: boolean; children: React.ReactElement }
export declare function Tooltip(props: TooltipProps): React.ReactElement;

// ── Daten ──
export interface TableColumn<Row = any> { key: string; label: React.ReactNode; align?: 'left' | 'right'; mono?: boolean; lead?: boolean; width?: number | string; render?: (value: any, row: Row) => React.ReactNode }
export interface TableProps<Row = any> extends React.TableHTMLAttributes<HTMLTableElement> { columns: TableColumn<Row>[]; rows: Row[]; rowKey?: string; selectedKey?: string | number; onSelect?: (key: string | number, row: Row) => void; caption?: string; size?: RegisterName }
export declare function Table<Row = any>(props: TableProps<Row>): React.ReactElement;
export interface StatProps extends Div { label: React.ReactNode; value: React.ReactNode; unit?: React.ReactNode; delta?: React.ReactNode; deltaTone?: 'ok' | 'alert'; size?: RegisterName }
export declare function Stat(props: StatProps): React.ReactElement;
export interface StatGroupProps extends Div { size?: RegisterName }
export declare function StatGroup(props: StatGroupProps): React.ReactElement;
export interface KeyValueProps extends React.HTMLAttributes<HTMLDListElement> { items: Array<[React.ReactNode, React.ReactNode] | { label: React.ReactNode; value: React.ReactNode }> }
export declare function KeyValue(props: KeyValueProps): React.ReactElement;
export interface SparklineProps extends React.SVGAttributes<SVGSVGElement> { values: number[]; width?: number; height?: number; end?: boolean; label?: string }
export declare function Sparkline(props: SparklineProps): React.ReactElement | null;
export interface CodeBlockProps extends Omit<Div, 'title'> { code: string; lang?: 'yaml' | 'json' | 'bash' | 'sh' | 'text'; title?: React.ReactNode; copy?: boolean }
export declare function CodeBlock(props: CodeBlockProps): React.ReactElement;
export interface InlineCodeProps extends React.HTMLAttributes<HTMLElement> {}
export declare function InlineCode(props: InlineCodeProps): React.ReactElement;

// ── Flächen ──
export interface PanelProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> { title?: React.ReactNode; actions?: React.ReactNode; footer?: React.ReactNode; flush?: boolean; size?: RegisterName; as?: keyof JSX.IntrinsicElements }
export declare function Panel(props: PanelProps): React.ReactElement;
export interface ShellProps extends Div { layout?: 'app' | 'docs'; side?: React.ReactNode; sideFooter?: React.ReactNode; top?: React.ReactNode; header?: React.ReactNode; aside?: React.ReactNode; sideWidth?: number | string; asideWidth?: number | string }
export declare function Shell(props: ShellProps): React.ReactElement;
export interface ModalProps extends Omit<Div, 'title'> { open?: boolean; title?: React.ReactNode; actions?: React.ReactNode; onClose?: () => void; inline?: boolean }
export declare function Modal(props: ModalProps): React.ReactElement | null;
export interface TabsProps { tabs: Array<{ id: string; label: React.ReactNode; content?: React.ReactNode }>; value?: string; defaultValue?: string; onChange?: (id: string) => void; size?: RegisterName; className?: string }
export declare function Tabs(props: TabsProps): React.ReactElement;
export interface DisclosureProps extends Omit<React.DetailsHTMLAttributes<HTMLDetailsElement>, 'title'> { title: React.ReactNode; defaultOpen?: boolean; size?: RegisterName }
export declare function Disclosure(props: DisclosureProps): React.ReactElement;

// ── Navigation ──
export interface NavLink { id: string; label: React.ReactNode; href?: string }
export interface TopBarProps extends React.HTMLAttributes<HTMLElement> { brand?: React.ReactNode; links?: NavLink[]; linksAlign?: 'start' | 'end'; value?: string; onSelect?: (id: string) => void; end?: React.ReactNode; bare?: boolean; size?: RegisterName }
export declare function TopBar(props: TopBarProps): React.ReactElement;
export interface SideNavProps extends React.HTMLAttributes<HTMLElement> { sections: Array<{ label?: React.ReactNode; items: Array<NavLink & { badge?: number | string }> }>; value?: string; onSelect?: (id: string) => void; size?: RegisterName }
export declare function SideNav(props: SideNavProps): React.ReactElement;
export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> { items: Array<{ label: React.ReactNode; href?: string }>; size?: RegisterName }
export declare function Breadcrumbs(props: BreadcrumbsProps): React.ReactElement;
export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> { page: number; pageCount: number; onChange?: (page: number) => void; summary?: React.ReactNode }
export declare function Pagination(props: PaginationProps): React.ReactElement;
export interface TocProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title' | 'onSelect'> { title?: string; items: Array<{ id: string; label: React.ReactNode; level?: 1 | 2; href?: string }>; value?: string; onSelect?: (id: string) => void }
export declare function Toc(props: TocProps): React.ReactElement;
export interface PrevNextProps extends React.HTMLAttributes<HTMLElement> { prev?: { label: React.ReactNode; href?: string }; next?: { label: React.ReactNode; href?: string } }
export declare function PrevNext(props: PrevNextProps): React.ReactElement;

// ── Marketing ──
export interface KickerProps extends Div { plain?: boolean; as?: keyof JSX.IntrinsicElements }
export declare function Kicker(props: KickerProps): React.ReactElement;
export interface HeroProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> { kicker?: React.ReactNode; title: React.ReactNode; text?: React.ReactNode; actions?: React.ReactNode; art?: React.ReactNode; nav?: React.ReactNode; corner?: React.ReactNode; theme?: 'dark' | 'light' }
export declare function Hero(props: HeroProps): React.ReactElement;
export interface FeatureCardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> { index?: React.ReactNode; title: React.ReactNode; text?: React.ReactNode; link?: { label: React.ReactNode; href?: string } }
export declare function FeatureCard(props: FeatureCardProps): React.ReactElement;
export interface ProjectCardProps extends React.HTMLAttributes<HTMLElement> { org?: string; langs?: string[]; name: React.ReactNode; text?: React.ReactNode; links?: Array<{ label: React.ReactNode; href?: string }>; tint?: TintKey }
export declare function ProjectCard(props: ProjectCardProps): React.ReactElement;
export interface FooterProps extends React.HTMLAttributes<HTMLElement> { note?: React.ReactNode; links?: Array<{ label: React.ReactNode; href?: string }> }
export declare function Footer(props: FooterProps): React.ReactElement;

// ── Doku ──
export interface ProseProps extends React.HTMLAttributes<HTMLElement> { as?: keyof JSX.IntrinsicElements }
export declare function Prose(props: ProseProps): React.ReactElement;

// ── Slides ──
export interface SlideProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> { layout?: 'title' | 'statement' | 'number' | 'content'; kicker?: React.ReactNode; title?: React.ReactNode; text?: React.ReactNode; number?: React.ReactNode; unit?: React.ReactNode; footer?: React.ReactNode; page?: React.ReactNode; art?: React.ReactNode; theme?: 'dark' | 'light'; tint?: TintKey }
export declare function Slide(props: SlideProps): React.ReactElement;
export interface BigNumberProps extends Div { value: React.ReactNode; unit?: React.ReactNode; caption?: React.ReactNode }
export declare function BigNumber(props: BigNumberProps): React.ReactElement;

/** standalone/scene.js: the scene without React. Starts every `.ts-scene[data-scene]`; the element's data-scene, data-focus, data-density and data-paused attributes steer it. */
export interface TSprockSceneApi { version: string; mount(el: Element): boolean; unmount(el: Element): void; mountAll(root?: ParentNode): number; retint(): void }

declare global { interface Window { TSprock: typeof import('./index'); TSprockScene?: TSprockSceneApi } }
