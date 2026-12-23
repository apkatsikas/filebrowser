package storage

import (
	"github.com/apkatsikas/filebrowser/auth"
	"github.com/apkatsikas/filebrowser/settings"
	"github.com/apkatsikas/filebrowser/share"
	"github.com/apkatsikas/filebrowser/users"
)

// Storage is a storage powered by a Backend which makes the necessary
// verifications when fetching and saving data to ensure consistency.
type Storage struct {
	Users    users.Store
	Share    *share.Storage
	Auth     *auth.Storage
	Settings *settings.Storage
}
