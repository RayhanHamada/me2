#!/bin/sh
# omp (oh-my-pi) installer for Debian and Debian-based distributions.
#
#   curl -fsSL https://rayhanhamada.my.id/install | sh
#
# Installs the runtime packages Debian does not reliably ship, then hands off to
# the upstream omp installer, forwarding every argument you pass:
#
#   curl -fsSL https://rayhanhamada.my.id/install | sh -s -- --binary
#   curl -fsSL https://rayhanhamada.my.id/install | sh -s -- --ref v1.2.3
#   curl -fsSL https://rayhanhamada.my.id/install | sh -s -- --source
#
# Overridable environment:
#   OMP_INSTALL_URL  upstream installer to run (default: https://omp.sh/install)
#   PI_INSTALL_DIR   where omp is installed (default: upstream's $HOME/.local/bin)
set -eu

OMP_INSTALL_URL="${OMP_INSTALL_URL:-https://omp.sh/install}"
APT_PACKAGES="ca-certificates curl unzip libstdc++6"

say() { printf '%s\n' "$*"; }
die() {
    printf 'error: %s\n' "$*" >&2
    exit 1
}

# --------------------------------------------------------------- distro check
[ -r /etc/os-release ] ||
    die "cannot read /etc/os-release; this installer targets Debian and Debian-based distributions"

# shellcheck disable=SC1091
. /etc/os-release

case "${ID:-} ${ID_LIKE:-}" in
    *debian*) ;;
    *)
        die "unsupported distribution: ${PRETTY_NAME:-${ID:-unknown}} (Debian or a Debian-based distro is required)"
        ;;
esac

command -v apt-get >/dev/null 2>&1 ||
    die "apt-get not found; this installer targets Debian and Debian-based distributions"

# ----------------------------------------------------------------- privilege
# Only apt needs root; the omp installer itself installs into the user's home.
if [ "$(id -u)" -eq 0 ]; then
    SUDO=""
elif command -v sudo >/dev/null 2>&1; then
    SUDO="sudo"
else
    die "installing system packages requires root; run as root or install sudo"
fi

as_root() {
    if [ -n "$SUDO" ]; then
        sudo "$@"
    else
        "$@"
    fi
}

# ------------------------------------------------------------- prerequisites
missing=""
for pkg in $APT_PACKAGES; do
    status="$(dpkg-query -W -f='${Status}' "$pkg" 2>/dev/null || true)"
    [ "$status" = "install ok installed" ] || missing="$missing $pkg"
done

if [ -n "$missing" ]; then
    say "Installing Debian packages:$missing"
    as_root apt-get update
    # Word splitting is intentional: $missing is a package list built above.
    # shellcheck disable=SC2086
    as_root apt-get install -y --no-install-recommends $missing
fi

# ---------------------------------------------------------------- omp itself
command -v curl >/dev/null 2>&1 ||
    die "curl is required to install omp but is not available"

say "Installing omp..."
curl -fsSL "$OMP_INSTALL_URL" | sh -s -- "$@"

# --------------------------------------------------------------- verification
INSTALL_DIR="${PI_INSTALL_DIR:-$HOME/.local/bin}"
if [ -x "$INSTALL_DIR/omp" ]; then
    omp_bin="$INSTALL_DIR/omp"
elif command -v omp >/dev/null 2>&1; then
    omp_bin="$(command -v omp)"
else
    die "omp was not found after the installer finished"
fi

say ""
say "✓ omp installed at $omp_bin"

case ":$PATH:" in
    *":$INSTALL_DIR:"*) ;;
    *) say "  Add it to your PATH:  export PATH=\"$INSTALL_DIR:\$PATH\"" ;;
esac
