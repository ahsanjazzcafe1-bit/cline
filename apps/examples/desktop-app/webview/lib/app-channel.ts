/**
 * Release-channel detection for the desktop app.
 *
 * Beta builds use prerelease versions. The version string is the single
 * source of truth for the channel.
 */

export const STABLE_PRODUCT_NAME = "REX";
export const BETA_PRODUCT_NAME = "REX Beta";

export function isBetaVersion(version: string | null | undefined): boolean {
	return typeof version === "string" && version.includes("-beta");
}

export function productNameForVersion(
	version: string | null | undefined,
): string {
	return isBetaVersion(version) ? BETA_PRODUCT_NAME : STABLE_PRODUCT_NAME;
}
