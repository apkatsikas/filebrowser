# Installation

File Browser is a single binary and can be used as a standalone executable. The installation and first time setup is quite straightforward independently of which system you use.

## Binary

Download the archive for your platform from the [releases page](https://github.com/apkatsikas/filebrowser/releases), extract it, and run the binary. For example, on Linux (amd64):

```sh
curl -fsSLO https://github.com/apkatsikas/filebrowser/releases/latest/download/linux-amd64-filebrowser.tar.gz
tar -xzf linux-amd64-filebrowser.tar.gz filebrowser
./filebrowser -r /path/to/your/files
```

File Browser is now up and running. Read the ["First Boot"](#first-boot) section for more information.

To build from source instead, see [CONTRIBUTING.md](../CONTRIBUTING.md).

## First Boot

Your instance is now up and running. File Browser will automatically bootstrap a database, in which the configuration and the users are stored. You can find the address in which your instance is running, as well as the randomly generated password for the user `admin`, in the console logs.

> [!WARNING]
>
> The automatically generated password for the user `admin` is only displayed once. If you fail to remember it, you will need to manually delete the database and start File Browser again.

Although this is the fastest way to bootstrap an instance, we recommend you to take a look at other possible options, by checking [`config init`](cli/filebrowser-config-init.md) and [`config set`](cli/filebrowser-config-set.md), to make the installation as safe and customized as it can be.

If your goal is to have a public-facing deployment, we recommend taking a look at the [deployment](deployment.md) page for more information on how you can secure your installation.
