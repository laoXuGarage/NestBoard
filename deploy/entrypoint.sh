#!/usr/bin/env sh
set -eu

APP_DIR="/app"
DATA_DIR="${NESTBOARD_DATA_DIR:-/data}"
DEFAULT_CONF_DIR="${APP_DIR}/defaults/conf"

# Create persistent dirs
mkdir -p "${DATA_DIR}/conf" "${DATA_DIR}/database" "${DATA_DIR}/uploads" "${DATA_DIR}/runtime/temp"

# True when the path is a real bind/volume mount point (must never be replaced by a symlink)
is_mountpoint() {
  [ -r /proc/mounts ] || return 1
  grep -qs " $1 " /proc/mounts
}

# Move data from a legacy image-local directory into DATA_DIR, then replace it with a symlink.
# - skips paths that are already symlinks or do not exist
# - skips real mount points (user bind mounts keep working untouched)
# - never deletes the original directory unless the copy succeeded
adopt_dir() {
  src="$1"
  dst="$2"
  if [ -L "${src}" ]; then
    return 0
  fi
  if [ ! -d "${src}" ]; then
    return 0
  fi
  if is_mountpoint "${src}"; then
    echo "[entrypoint] ${src} is a mount point, keeping it as-is"
    return 0
  fi
  if [ -n "$(ls -A "${src}" 2>/dev/null || true)" ]; then
    mkdir -p "${dst}"
    if ! cp -a "${src}/." "${dst}/" 2>/dev/null; then
      echo "[entrypoint] WARNING: failed to migrate ${src} -> ${dst}, keeping local directory"
      return 0
    fi
  fi
  if ! rm -rf "${src}" 2>/dev/null; then
    echo "[entrypoint] WARNING: could not remove ${src}, keeping local directory"
    return 0
  fi
  ln -s "${dst}" "${src}"
}

# Legacy image-local dirs (conf/database/uploads/runtime) become persistent before seeding,
# so data written by older images is no longer lost when the container is recreated.
adopt_dir "${APP_DIR}/conf" "${DATA_DIR}/conf"
adopt_dir "${APP_DIR}/database" "${DATA_DIR}/database"
adopt_dir "${APP_DIR}/uploads" "${DATA_DIR}/uploads"
adopt_dir "${APP_DIR}/runtime" "${DATA_DIR}/runtime"

# If this is a fresh volume, initialize config/db from image defaults/seed
# 1) conf
if [ -z "$(ls -A "${DATA_DIR}/conf" 2>/dev/null || true)" ]; then
  if [ -d "${DEFAULT_CONF_DIR}" ]; then
    cp -a "${DEFAULT_CONF_DIR}/." "${DATA_DIR}/conf/" || true
  elif [ -d "${APP_DIR}/conf" ]; then
    cp -a "${APP_DIR}/conf/." "${DATA_DIR}/conf/" || true
  fi
fi

# 2) database
if [ ! -f "${DATA_DIR}/database/database.db" ]; then
  if [ -f "${APP_DIR}/seed/database/database.db" ]; then
    cp -a "${APP_DIR}/seed/database/database.db" "${DATA_DIR}/database/database.db" || true
  fi
fi

# 3) uploads (only if empty)
if [ -z "$(ls -A "${DATA_DIR}/uploads" 2>/dev/null || true)" ] || { [ "$(ls -A "${DATA_DIR}/uploads" | wc -l | tr -d ' ')" = "1" ] && [ -f "${DATA_DIR}/uploads/.gitkeep" ]; }; then
  if [ -d "${APP_DIR}/seed/uploads" ]; then
    cp -a "${APP_DIR}/seed/uploads/." "${DATA_DIR}/uploads/" || true
  fi
fi

# Link runtime paths expected by the app (relative ./conf ./database ./uploads ./runtime)
link_dir() {
  src="$1"; dst="$2"
  if [ -L "${src}" ]; then
    rm -f "${src}" 2>/dev/null || true
    ln -s "${dst}" "${src}"
    return
  fi
  if [ -e "${src}" ]; then
    # Do not delete a real directory: it may be a legacy user bind mount.
    return
  fi
  ln -s "${dst}" "${src}"
}

link_dir "${APP_DIR}/conf" "${DATA_DIR}/conf"
link_dir "${APP_DIR}/database" "${DATA_DIR}/database"
link_dir "${APP_DIR}/uploads" "${DATA_DIR}/uploads"
link_dir "${APP_DIR}/runtime" "${DATA_DIR}/runtime"

exec "$@"
